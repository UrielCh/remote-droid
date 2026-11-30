import { h } from 'preact';
import { useEffect, useId, useState } from 'preact/hooks';
import type { RemoteDroidDeviceApi, SettingsNamespace } from '../../services/RemoteDroidDeviceApi.js';

type SystemTabProps = {
  deviceApi: RemoteDroidDeviceApi;
  active: boolean;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
};

const NAMESPACES: SettingsNamespace[] = ['global', 'system', 'secure'];

export function SystemTab({ deviceApi, active, onNotify }: SystemTabProps) {
  const baseId = useId();
  const [propsData, setPropsData] = useState<Record<string, string>>({});
  const [propsPrefix, setPropsPrefix] = useState<string>('');
  const [propsSearch, setPropsSearch] = useState<string>('');
  const [loadingProps, setLoadingProps] = useState<boolean>(false);
  const [loadedOnce, setLoadedOnce] = useState<boolean>(false);

  const [namespace, setNamespace] = useState<SettingsNamespace>('global');
  const [settingsData, setSettingsData] = useState<Record<string, string>>({});
  const [settingsSearch, setSettingsSearch] = useState<string>('');
  const [loadingSettings, setLoadingSettings] = useState<boolean>(false);

  const [editKey, setEditKey] = useState<string>('');
  const [editVal, setEditVal] = useState<string>('');
  const [savingSetting, setSavingSetting] = useState<boolean>(false);

  useEffect(() => {
    setLoadedOnce(false);
    setPropsData({});
    setSettingsData({});
  }, [deviceApi]);

  const loadProps = async (forceFresh = false): Promise<void> => {
    setLoadingProps(true);
    try {
      const data = await deviceApi.getProps(propsPrefix.trim() || undefined, forceFresh ? 100 : 60000);
      setPropsData(data);
      setLoadedOnce(true);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingProps(false);
    }
  };

  const loadSettings = async (ns: SettingsNamespace = namespace): Promise<void> => {
    setLoadingSettings(true);
    try {
      const data = await deviceApi.getSettings(ns);
      setSettingsData(data);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingSettings(false);
    }
  };

  useEffect(() => {
    if (active && !loadedOnce && !loadingProps) {
      void loadProps(false);
      void loadSettings(namespace);
    }
  }, [active, loadedOnce, deviceApi]);

  const applyQuickSetting = async (ns: SettingsNamespace, key: string, value: string, label: string): Promise<void> => {
    setSavingSetting(true);
    try {
      await deviceApi.setSetting(ns, key, value);
      onNotify('success', label);
      if (ns === namespace) {
        setSettingsData((prev) => ({ ...prev, [key]: value }));
      }
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setSavingSetting(false);
    }
  };

  const handleSaveSetting = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!editKey.trim()) return;
    await applyQuickSetting(namespace, editKey.trim(), editVal, `Set ${namespace}/${editKey.trim()} = ${editVal}`);
  };

  const propEntries = Object.entries(propsData)
    .filter(([k, v]) => {
      if (!propsSearch.trim()) return true;
      const q = propsSearch.toLowerCase();
      return k.toLowerCase().includes(q) || v.toLowerCase().includes(q);
    })
    .sort((a, b) => a[0].localeCompare(b[0]));

  const settingEntries = Object.entries(settingsData)
    .filter(([k, v]) => {
      if (!settingsSearch.trim()) return true;
      const q = settingsSearch.toLowerCase();
      return k.toLowerCase().includes(q) || v.toLowerCase().includes(q);
    })
    .sort((a, b) => a[0].localeCompare(b[0]));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section class="card" aria-labelledby={`${baseId}-props-h`}>
        <div class="card-header">
          <h3 id={`${baseId}-props-h`} class="card-title">
            System Properties — GET /props ({propEntries.length})
          </h3>
          <button type="button" class="btn btn-sm" disabled={loadingProps} onClick={() => void loadProps(true)}>
            {loadingProps ? 'Loading…' : 'Refresh Props'}
          </button>
        </div>

        <div class="form-row">
          <div class="field">
            <label for={`${baseId}-prefix`}>Server Prefix Filter (comma-separated)</label>
            <input
              id={`${baseId}-prefix`}
              type="text"
              class="input mono"
              placeholder="ro.product,ro.build,gsm"
              value={propsPrefix}
              onInput={(e) => setPropsPrefix((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
          <button type="button" class="btn btn-primary btn-sm" disabled={loadingProps} onClick={() => void loadProps(false)}>
            Query Prefix
          </button>
          <search style={{ flex: 1, minInlineSize: '11rem' }}>
            <div class="field">
              <label for={`${baseId}-prop-search`}>Search loaded properties</label>
              <input
                id={`${baseId}-prop-search`}
                type="search"
                class="input mono"
                placeholder="sdk, model, abi, serial…"
                value={propsSearch}
                onInput={(e) => setPropsSearch((e.currentTarget as HTMLInputElement).value)}
              />
            </div>
          </search>
        </div>

        <div tabIndex={0} role="region" aria-labelledby={`${baseId}-props-cap`} class="table-wrapper">
          <table class="data-table" style={{ '--label-2': '"Value"', '--label-3': '"Copy"' } as Record<string, string>}>
            <caption id={`${baseId}-props-cap`}>Android getprop system properties</caption>
            <thead>
              <tr>
                <th scope="col">Property Key</th>
                <th scope="col">Value</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {propEntries.slice(0, 300).map(([key, val]) => (
                <tr key={key}>
                  <th scope="row">{key}</th>
                  <td class="mono" style={{ wordBreak: 'break-all' }}>
                    {val}
                  </td>
                  <td>
                    <button
                      type="button"
                      class="btn btn-sm"
                      aria-label={`Copy value of ${key}`}
                      onClick={() => {
                        void navigator.clipboard?.writeText(val);
                        onNotify('info', `Copied ${key}`);
                      }}
                    >
                      Copy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card" aria-labelledby={`${baseId}-settings-h`}>
        <div class="card-header">
          <h3 id={`${baseId}-settings-h`} class="card-title">
            Android Settings (/settings/:namespace)
          </h3>
          <div class="chip-row">
            {NAMESPACES.map((ns) => (
              <button
                key={ns}
                type="button"
                class={namespace === ns ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                onClick={() => {
                  setNamespace(ns);
                  void loadSettings(ns);
                }}
              >
                {ns}
              </button>
            ))}
            <button type="button" class="btn btn-sm" disabled={loadingSettings} onClick={() => void loadSettings(namespace)}>
              {loadingSettings ? 'Loading…' : 'Reload'}
            </button>
          </div>
        </div>

        <div class="chip-row">
          <button
            type="button"
            class="btn btn-sm"
            disabled={savingSetting}
            onClick={() => void applyQuickSetting('system', 'show_touches', '1', 'Enabled Show Touches')}
          >
            Show Touches: ON
          </button>
          <button
            type="button"
            class="btn btn-sm"
            disabled={savingSetting}
            onClick={() => void applyQuickSetting('system', 'show_touches', '0', 'Disabled Show Touches')}
          >
            Show Touches: OFF
          </button>
          <button
            type="button"
            class="btn btn-sm"
            disabled={savingSetting}
            onClick={() => void applyQuickSetting('global', 'stay_on_while_plugged_in', '7', 'Enabled Stay Awake While Plugged')}
          >
            Stay Awake: ON
          </button>
          <button
            type="button"
            class="btn btn-sm"
            disabled={savingSetting}
            onClick={() => void applyQuickSetting('global', 'stay_on_while_plugged_in', '0', 'Disabled Stay Awake')}
          >
            Stay Awake: OFF
          </button>
          <button
            type="button"
            class="btn btn-sm"
            disabled={savingSetting}
            onClick={async () => {
              await applyQuickSetting('global', 'animator_duration_scale', '0', 'Animations 0x');
              await applyQuickSetting('global', 'transition_animation_scale', '0', 'Transitions 0x');
              await applyQuickSetting('global', 'window_animation_scale', '0', 'Window animations 0x');
            }}
          >
            Animations: 0x (Fast)
          </button>
          <button
            type="button"
            class="btn btn-sm"
            disabled={savingSetting}
            onClick={async () => {
              await applyQuickSetting('global', 'animator_duration_scale', '1', 'Animations 1x');
              await applyQuickSetting('global', 'transition_animation_scale', '1', 'Transitions 1x');
              await applyQuickSetting('global', 'window_animation_scale', '1', 'Window animations 1x');
            }}
          >
            Animations: 1x
          </button>
        </div>

        <form onSubmit={handleSaveSetting} class="form-row">
          <div class="field">
            <label for={`${baseId}-set-key`}>Key ({namespace})</label>
            <input
              id={`${baseId}-set-key`}
              type="text"
              required
              class="input mono"
              placeholder="screen_brightness"
              value={editKey}
              onInput={(e) => setEditKey((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
          <div class="field">
            <label for={`${baseId}-set-val`}>Value</label>
            <input
              id={`${baseId}-set-val`}
              type="text"
              required
              class="input mono"
              placeholder="128"
              value={editVal}
              onInput={(e) => setEditVal((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
          <button type="submit" class="btn btn-primary btn-sm" disabled={savingSetting || !editKey.trim()}>
            Put Setting
          </button>
        </form>

        <search>
          <div class="field">
            <label for={`${baseId}-set-search`}>Filter {namespace} settings ({settingEntries.length})</label>
            <input
              id={`${baseId}-set-search`}
              type="search"
              class="input mono"
              placeholder="brightness, timeout, scale, adb…"
              value={settingsSearch}
              onInput={(e) => setSettingsSearch((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
        </search>

        <div tabIndex={0} role="region" aria-labelledby={`${baseId}-set-cap`} class="table-wrapper">
          <table class="data-table" style={{ '--label-2': '"Value"', '--label-3': '"Edit"' } as Record<string, string>}>
            <caption id={`${baseId}-set-cap`}>Android {namespace} settings</caption>
            <thead>
              <tr>
                <th scope="col">Setting Key</th>
                <th scope="col">Current Value</th>
                <th scope="col">Edit</th>
              </tr>
            </thead>
            <tbody>
              {settingEntries.slice(0, 250).map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td class="mono" style={{ wordBreak: 'break-all' }}>
                    {v}
                  </td>
                  <td>
                    <button
                      type="button"
                      class="btn btn-sm"
                      aria-label={`Edit setting ${k}`}
                      onClick={() => {
                        setEditKey(k);
                        setEditVal(v);
                      }}
                    >
                      Load
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
