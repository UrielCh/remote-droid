import { h } from 'preact';
import { useEffect, useId, useState } from 'preact/hooks';
import type { ConfirmState } from '../ConfirmDialog.js';
import type { RemoteDroidDeviceApi, StartActivityPayload } from '../../services/RemoteDroidDeviceApi.js';

type AppsTabProps = {
  deviceApi: RemoteDroidDeviceApi;
  active: boolean;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
  onConfirm: (req: ConfirmState) => void;
};

export function AppsTab({ deviceApi, active, onNotify, onConfirm }: AppsTabProps) {
  const baseId = useId();
  const [packages, setPackages] = useState<string[]>([]);
  const [loadedOnce, setLoadedOnce] = useState<boolean>(false);
  const [loadingPkgs, setLoadingPkgs] = useState<boolean>(false);
  const [pkgFilter, setPkgFilter] = useState<string>('');
  const [hideSystemPrefix, setHideSystemPrefix] = useState<boolean>(false);
  const [selectedPkgDump, setSelectedPkgDump] = useState<{ pkg: string; info: string } | null>(null);

  const [apkUrl, setApkUrl] = useState<string>('');
  const [apkFile, setApkFile] = useState<File | null>(null);
  const [installing, setInstalling] = useState<boolean>(false);

  const [actComponent, setActComponent] = useState<string>('');
  const [actAction, setActAction] = useState<string>('android.intent.action.VIEW');
  const [actData, setActData] = useState<string>('https://example.com');
  const [actCategory, setActCategory] = useState<string>('');
  const [actMimeType, setActMimeType] = useState<string>('');

  const loadPackages = async (viaCmd = false): Promise<void> => {
    setLoadingPkgs(true);
    try {
      const list = viaCmd ? await deviceApi.getCmdPackages() : await deviceApi.getPackages();
      setPackages(list);
      setLoadedOnce(true);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingPkgs(false);
    }
  };

  useEffect(() => {
    setLoadedOnce(false);
    setPackages([]);
    setSelectedPkgDump(null);
  }, [deviceApi]);

  useEffect(() => {
    if (active && !loadedOnce && !loadingPkgs) {
      void loadPackages(false);
    }
  }, [active, loadedOnce, deviceApi]);

  const filteredPackages = packages.filter((pkg) => {
    if (hideSystemPrefix && (pkg.startsWith('com.android.') || pkg.startsWith('android'))) {
      return false;
    }
    if (!pkgFilter.trim()) return true;
    return pkg.toLowerCase().includes(pkgFilter.trim().toLowerCase());
  });

  const handleInstallUrl = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!apkUrl.trim()) return;
    setInstalling(true);
    try {
      const ok = await deviceApi.installApkByUrl(apkUrl.trim());
      if (ok) {
        onNotify('success', 'APK downloaded and installed on device');
        setApkUrl('');
        void loadPackages();
      } else {
        onNotify('error', 'APK installation returned false');
      }
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setInstalling(false);
    }
  };

  const handleInstallFile = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!apkFile) return;
    setInstalling(true);
    try {
      await deviceApi.installApkFile(apkFile);
      onNotify('success', `Installed ${apkFile.name}`);
      setApkFile(null);
      void loadPackages();
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setInstalling(false);
    }
  };

  const handleStartActivity = async (e: Event): Promise<void> => {
    e.preventDefault();
    const payload: StartActivityPayload = {};
    if (actComponent.trim()) payload.component = actComponent.trim();
    if (actAction.trim()) payload.action = actAction.trim();
    if (actData.trim()) payload.data = actData.trim();
    if (actCategory.trim()) payload.category = actCategory.trim();
    if (actMimeType.trim()) payload.mimeType = actMimeType.trim();

    try {
      await deviceApi.startActivity(payload);
      onNotify('success', 'Started Android Activity');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    }
  };

  const handleInspectPackage = async (pkg: string): Promise<void> => {
    try {
      const info = await deviceApi.getDumpsys(
        'package',
        pkg,
        'versionName|versionCode|firstInstallTime|lastUpdateTime|userId',
      );
      setSelectedPkgDump({ pkg, info: info || '(No matching package metadata)' });
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div class="split-two">
        <section class="card" aria-labelledby={`${baseId}-install-h`}>
          <h3 id={`${baseId}-install-h`} class="card-title">
            Install APK (/install & /install-apk)
          </h3>

          <form onSubmit={handleInstallUrl} class="form-row">
            <div class="field">
              <label for={`${baseId}-apk-url`}>APK Download URL</label>
              <input
                id={`${baseId}-apk-url`}
                type="url"
                class="input mono"
                placeholder="https://example.com/app.apk"
                value={apkUrl}
                onInput={(e) => setApkUrl((e.currentTarget as HTMLInputElement).value)}
              />
            </div>
            <button type="submit" class="btn btn-primary btn-sm" disabled={installing || !apkUrl.trim()}>
              {installing ? 'Installing…' : 'Install URL'}
            </button>
          </form>

          <form onSubmit={handleInstallFile} class="form-row">
            <div class="field">
              <label for={`${baseId}-apk-file`}>Upload Local .apk File</label>
              <input
                id={`${baseId}-apk-file`}
                type="file"
                accept=".apk,application/vnd.android.package-archive"
                class="input"
                onChange={(e) => setApkFile((e.currentTarget as HTMLInputElement).files?.[0] ?? null)}
              />
            </div>
            <button type="submit" class="btn btn-primary btn-sm" disabled={installing || !apkFile}>
              {installing ? 'Uploading…' : 'Upload & Install'}
            </button>
          </form>
        </section>

        <section class="card" aria-labelledby={`${baseId}-act-h`}>
          <h3 id={`${baseId}-act-h`} class="card-title">
            Start Activity / Intent (POST /start-activity)
          </h3>
          <form onSubmit={handleStartActivity} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <div class="form-row">
              <div class="field">
                <label for={`${baseId}-act-action`}>Action (-a)</label>
                <input
                  id={`${baseId}-act-action`}
                  type="text"
                  class="input mono"
                  placeholder="android.intent.action.VIEW"
                  value={actAction}
                  onInput={(e) => setActAction((e.currentTarget as HTMLInputElement).value)}
                />
              </div>
              <div class="field">
                <label for={`${baseId}-act-data`}>Data URI (-d)</label>
                <input
                  id={`${baseId}-act-data`}
                  type="text"
                  class="input mono"
                  placeholder="https://example.com"
                  value={actData}
                  onInput={(e) => setActData((e.currentTarget as HTMLInputElement).value)}
                />
              </div>
            </div>
            <div class="form-row">
              <div class="field">
                <label for={`${baseId}-act-comp`}>Component (-n, optional)</label>
                <input
                  id={`${baseId}-act-comp`}
                  type="text"
                  class="input mono"
                  placeholder="com.android.chrome/com.google.android.apps.chrome.Main"
                  value={actComponent}
                  onInput={(e) => setActComponent((e.currentTarget as HTMLInputElement).value)}
                />
              </div>
              <div class="field" style={{ maxInlineSize: '10rem' }}>
                <label for={`${baseId}-act-cat`}>Category (-c)</label>
                <input
                  id={`${baseId}-act-cat`}
                  type="text"
                  class="input mono"
                  value={actCategory}
                  onInput={(e) => setActCategory((e.currentTarget as HTMLInputElement).value)}
                />
              </div>
              <div class="field" style={{ maxInlineSize: '9rem' }}>
                <label for={`${baseId}-act-mime`}>MIME (-t)</label>
                <input
                  id={`${baseId}-act-mime`}
                  type="text"
                  class="input mono"
                  value={actMimeType}
                  onInput={(e) => setActMimeType((e.currentTarget as HTMLInputElement).value)}
                />
              </div>
            </div>
            <div class="chip-row">
              <button type="submit" class="btn btn-primary btn-sm">
                Start Activity
              </button>
              <button
                type="button"
                class="btn btn-sm"
                onClick={() => {
                  setActAction('android.settings.SETTINGS');
                  setActData('');
                  setActComponent('');
                }}
              >
                Preset: Android Settings
              </button>
              <button
                type="button"
                class="btn btn-sm"
                onClick={() => {
                  setActAction('android.settings.WIFI_SETTINGS');
                  setActData('');
                  setActComponent('');
                }}
              >
                Preset: Wi-Fi Settings
              </button>
            </div>
          </form>
        </section>
      </div>

      <section class="card" aria-labelledby={`${baseId}-pkg-h`}>
        <div class="card-header">
          <h3 id={`${baseId}-pkg-h`} class="card-title">
            Installed Packages ({filteredPackages.length}/{packages.length})
          </h3>
          <div class="chip-row">
            <button type="button" class="btn btn-sm" disabled={loadingPkgs} onClick={() => void loadPackages(false)}>
              {loadingPkgs ? 'Loading…' : 'Reload (/packages)'}
            </button>
            <button type="button" class="btn btn-sm" disabled={loadingPkgs} onClick={() => void loadPackages(true)}>
              Reload (/cmd/package)
            </button>
          </div>
        </div>

        <div class="form-row">
          <search style={{ flex: 1, minInlineSize: '12rem' }}>
            <div class="field">
              <label for={`${baseId}-pkg-search`}>Filter packages</label>
              <input
                id={`${baseId}-pkg-search`}
                type="search"
                class="input mono"
                placeholder="com.android.chrome…"
                value={pkgFilter}
                onInput={(e) => setPkgFilter((e.currentTarget as HTMLInputElement).value)}
              />
            </div>
          </search>
          <label class="checkbox-label">
            <input
              type="checkbox"
              checked={hideSystemPrefix}
              onChange={(e) => setHideSystemPrefix((e.currentTarget as HTMLInputElement).checked)}
            />
            <span>Hide com.android.*</span>
          </label>
        </div>

        {selectedPkgDump && (
          <div class="card" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div class="card-header">
              <strong class="mono">{selectedPkgDump.pkg}</strong>
              <button type="button" class="btn btn-sm" onClick={() => setSelectedPkgDump(null)}>
                Close Info
              </button>
            </div>
            <pre role="region" aria-label={`Package metadata for ${selectedPkgDump.pkg}`} tabIndex={0} class="terminal-block">
              <code>{selectedPkgDump.info}</code>
            </pre>
          </div>
        )}

        <div tabIndex={0} role="region" aria-labelledby={`${baseId}-pkg-caption`} class="table-wrapper">
          <table class="data-table" style={{ '--label-2': '"Actions"' } as Record<string, string>}>
            <caption id={`${baseId}-pkg-caption`}>Installed Android application packages</caption>
            <thead>
              <tr>
                <th scope="col">Package Name</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPackages.slice(0, 250).map((pkg) => (
                <tr key={pkg}>
                  <th scope="row">{pkg}</th>
                  <td>
                    <div class="chip-row">
                      <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        aria-label={`Launch ${pkg}`}
                        onClick={() =>
                          void deviceApi
                            .launchPackage(pkg)
                            .then((r) =>
                              onNotify(r.launched ? 'success' : 'info', r.launched ? `Launched ${pkg}` : r.output),
                            )
                            .catch((err: unknown) => onNotify('error', err instanceof Error ? err.message : String(err)))
                        }
                      >
                        Launch
                      </button>
                      <button
                        type="button"
                        class="btn btn-sm"
                        aria-label={`Force stop ${pkg}`}
                        onClick={() =>
                          void deviceApi
                            .forceStopPackage(pkg)
                            .then(() => onNotify('success', `Force-stopped ${pkg}`))
                            .catch((err: unknown) => onNotify('error', err instanceof Error ? err.message : String(err)))
                        }
                      >
                        Force Stop
                      </button>
                      <button
                        type="button"
                        class="btn btn-sm"
                        aria-label={`Inspect version of ${pkg}`}
                        onClick={() => void handleInspectPackage(pkg)}
                      >
                        Info
                      </button>
                      <button
                        type="button"
                        class="btn btn-sm"
                        aria-label={`Clear data for ${pkg}`}
                        onClick={() =>
                          onConfirm({
                            title: `Clear app data for ${pkg}?`,
                            description: `This runs pm clear on ${pkg}, permanently deleting its local data, cache, and accounts on ${deviceApi.serial}.`,
                            confirmLabel: 'Clear App Data',
                            danger: true,
                            onConfirm: async () => {
                              await deviceApi.clearPackage(pkg);
                              onNotify('success', `Cleared data for ${pkg}`);
                            },
                          })
                        }
                      >
                        Clear Data
                      </button>
                      <button
                        type="button"
                        class="btn btn-danger btn-sm"
                        aria-label={`Uninstall ${pkg}`}
                        onClick={() =>
                          onConfirm({
                            title: `Uninstall ${pkg}?`,
                            description: `This will uninstall ${pkg} from ${deviceApi.serial}.`,
                            confirmLabel: 'Uninstall',
                            danger: true,
                            onConfirm: async () => {
                              await deviceApi.uninstallPackage(pkg);
                              onNotify('success', `Uninstalled ${pkg}`);
                              void loadPackages();
                            },
                          })
                        }
                      >
                        Uninstall
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredPackages.length > 250 && (
          <p class="muted">Showing first 250 of {filteredPackages.length} matching packages. Refine filter to narrow results.</p>
        )}
      </section>
    </div>
  );
}
