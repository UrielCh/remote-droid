import { h } from 'preact';
import { useEffect, useId, useState } from 'preact/hooks';
import { ChromeTabView } from '../../ChromeTabView.js';
import type { CDPListItem, RemoteDroidDeviceApi } from '../../services/RemoteDroidDeviceApi.js';

type NetworkTabProps = {
  deviceApi: RemoteDroidDeviceApi;
  active: boolean;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
};

export function NetworkTab({ deviceApi, active, onNotify }: NetworkTabProps) {
  const baseId = useId();
  const [chromeVersion, setChromeVersion] = useState<string>('');
  const [cdpSocket, setCdpSocket] = useState<string>('localabstract:chrome_devtools_remote');
  const [tabs, setTabs] = useState<CDPListItem[]>([]);
  const [loadingCdp, setLoadingCdp] = useState<boolean>(false);
  const [loadedOnce, setLoadedOnce] = useState<boolean>(false);

  const [fwRemote, setFwRemote] = useState<string>('localabstract:chrome_devtools_remote');
  const [fwPath, setFwPath] = useState<string>('json/version');
  const [fwLoading, setFwLoading] = useState<boolean>(false);
  const [fwResult, setFwResult] = useState<{ status: number; contentType: string; body: string } | null>(null);

  useEffect(() => {
    setLoadedOnce(false);
    setTabs([]);
    setChromeVersion('');
    setFwResult(null);
  }, [deviceApi]);

  const loadCdpTabs = async (): Promise<void> => {
    setLoadingCdp(true);
    try {
      const [ver, list] = await Promise.all([
        deviceApi.getChromeVersion(),
        deviceApi.getCdpJson(cdpSocket).catch(() => []),
      ]);
      setChromeVersion(ver);
      setTabs(list);
      setLoadedOnce(true);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingCdp(false);
    }
  };

  useEffect(() => {
    if (active && !loadedOnce && !loadingCdp) {
      void loadCdpTabs();
    }
  }, [active, loadedOnce, deviceApi]);

  const handleForwardRequest = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!fwRemote.trim() || !fwPath.trim()) return;
    setFwLoading(true);
    try {
      const res = await deviceApi.forwardGet(fwRemote, fwPath);
      setFwResult(res);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setFwLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section class="card" aria-labelledby={`${baseId}-cdp-h`}>
        <div class="card-header">
          <div>
            <h3 id={`${baseId}-cdp-h`} class="card-title">
              Chrome / WebView DevTools Protocol Tunnel
            </h3>
            <p class="muted">
              Installed Chrome: <code>{chromeVersion || 'Unknown / not detected'}</code>
            </p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" disabled={loadingCdp} onClick={() => void loadCdpTabs()}>
            {loadingCdp ? 'Scanning…' : 'Scan Open CDP Targets'}
          </button>
        </div>

        <div class="form-row">
          <div class="field">
            <label for={`${baseId}-socket`}>DevTools Remote Socket</label>
            <input
              id={`${baseId}-socket`}
              type="text"
              class="input mono"
              value={cdpSocket}
              onInput={(e) => setCdpSocket((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
          <button
            type="button"
            class="btn btn-sm"
            onClick={() =>
              void deviceApi
                .startActivity({
                  action: 'android.intent.action.VIEW',
                  data: 'https://example.com',
                  component: 'com.android.chrome/com.google.android.apps.chrome.Main',
                })
                .then(() => {
                  onNotify('success', 'Launched Chrome on device');
                  setTimeout(() => void loadCdpTabs(), 1200);
                })
                .catch((err: unknown) => onNotify('error', err instanceof Error ? err.message : String(err)))
            }
          >
            Launch Chrome on Device
          </button>
        </div>

        {tabs.length === 0 ? (
          <p class="muted">
            No open CDP targets found on <code>{cdpSocket}</code>. Launch Chrome on the device and click "Scan Open CDP Targets".
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {tabs.map((tab) => (
              <ChromeTabView
                key={tab.id}
                tab={tab}
                redmoteApi={deviceApi}
                socketName={cdpSocket}
                onNotify={onNotify}
              />
            ))}
          </div>
        )}
      </section>

      <section class="card" aria-labelledby={`${baseId}-fw-h`}>
        <h3 id={`${baseId}-fw-h`} class="card-title">
          HTTP Port & Socket Forwarder (GET /fw/:remote/*path)
        </h3>
        <p class="muted">
          Tunnels an HTTP GET request to any local TCP port (e.g. <code>tcp:8080</code>) or Unix abstract socket on the Android device.
        </p>

        <form onSubmit={handleForwardRequest} class="form-row">
          <div class="field">
            <label for={`${baseId}-fw-rem`}>Remote Target</label>
            <input
              id={`${baseId}-fw-rem`}
              type="text"
              required
              class="input mono"
              placeholder="tcp:8080 or localabstract:chrome_devtools_remote"
              value={fwRemote}
              onInput={(e) => setFwRemote((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
          <div class="field">
            <label for={`${baseId}-fw-path`}>Request Path</label>
            <input
              id={`${baseId}-fw-path`}
              type="text"
              required
              class="input mono"
              placeholder="json/version"
              value={fwPath}
              onInput={(e) => setFwPath((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
          <button type="submit" class="btn btn-primary btn-sm" disabled={fwLoading}>
            {fwLoading ? 'Forwarding…' : 'Send GET'}
          </button>
        </form>

        {fwResult && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            <div class="chip-row">
              <span class={`badge ${fwResult.status >= 200 && fwResult.status < 300 ? 'badge-online' : 'badge-offline'}`}>
                HTTP {fwResult.status}
              </span>
              <span class="badge mono">{fwResult.contentType}</span>
            </div>
            <pre role="region" aria-label="Forwarded HTTP response body" tabIndex={0} class="terminal-block">
              <code>{fwResult.body}</code>
            </pre>
          </div>
        )}
      </section>
    </div>
  );
}
