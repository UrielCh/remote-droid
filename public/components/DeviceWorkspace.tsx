import { h } from 'preact';
import { useId, useMemo, useRef, useState } from 'preact/hooks';
import { PhoneScreen } from '../PhoneScreen.js';
import { RemoteDroidDeviceApi } from '../services/RemoteDroidDeviceApi.js';
import type { ConfirmState } from './ConfirmDialog.js';
import { AppsTab } from './tabs/AppsTab.js';
import { ControlsTab } from './tabs/ControlsTab.js';
import { DumpsysTab } from './tabs/DumpsysTab.js';
import { FilesTab } from './tabs/FilesTab.js';
import { NetworkTab } from './tabs/NetworkTab.js';
import { ShellTab } from './tabs/ShellTab.js';
import { SystemTab } from './tabs/SystemTab.js';
import { TelephonyLogsTab } from './tabs/TelephonyLogsTab.js';

type DeviceWorkspaceProps = {
  apiBaseUrl: string;
  serial: string;
  token?: string;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
  onConfirm: (req: ConfirmState) => void;
};

const WORKBENCH_TABS = [
  { id: 'controls', label: 'Controls & Input' },
  { id: 'apps', label: 'Apps & APKs' },
  { id: 'shell', label: 'Shell & Processes' },
  { id: 'system', label: 'Props & Settings' },
  { id: 'dumpsys', label: 'Dumpsys' },
  { id: 'files', label: 'Files' },
  { id: 'network', label: 'CDP & Forward' },
  { id: 'telephony', label: 'SMS & Logs' },
] as const;

type WorkbenchTabId = (typeof WORKBENCH_TABS)[number]['id'];

export function DeviceWorkspace({ apiBaseUrl, serial, token, onNotify, onConfirm }: DeviceWorkspaceProps) {
  const baseId = useId();
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState<WorkbenchTabId>('controls');

  const deviceApi = useMemo(() => new RemoteDroidDeviceApi(apiBaseUrl, serial, token), [apiBaseUrl, serial, token]);

  const selectTab = (tabId: WorkbenchTabId, focusBtn = false): void => {
    setActiveTab(tabId);
    requestAnimationFrame(() => {
      const btn = tablistRef.current?.querySelector<HTMLButtonElement>(`[data-tab-id="${tabId}"]`);
      if (btn) {
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (focusBtn) btn.focus();
      }
    });
  };

  const handleTabKeyDown = (e: KeyboardEvent, currentIndex: number): void => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % WORKBENCH_TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + WORKBENCH_TABS.length) % WORKBENCH_TABS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = WORKBENCH_TABS.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(WORKBENCH_TABS[nextIndex].id, true);
    }
  };

  return (
    <div class="studio-layout">
      <PhoneScreen baseUrl={apiBaseUrl} serial={serial} token={token} onNotify={onNotify} />

      <div class="tabs-container">
        <div
          ref={tablistRef}
          class="tablist-scroller"
          role="tablist"
          aria-label={`Control panels for device ${serial}`}
        >
          {WORKBENCH_TABS.map((t, idx) => {
            const selected = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`${baseId}-tab-${t.id}`}
                data-tab-id={t.id}
                tabIndex={selected ? 0 : -1}
                aria-selected={selected ? 'true' : 'false'}
                onClick={() => selectTab(t.id, false)}
                onKeyDown={(e) => handleTabKeyDown(e as unknown as KeyboardEvent, idx)}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-controls`} hidden={activeTab !== 'controls'}>
          <div class="tabpanel-inner">
            <ControlsTab deviceApi={deviceApi} onNotify={onNotify} onConfirm={onConfirm} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-apps`} hidden={activeTab !== 'apps'}>
          <div class="tabpanel-inner">
            <AppsTab deviceApi={deviceApi} active={activeTab === 'apps'} onNotify={onNotify} onConfirm={onConfirm} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-shell`} hidden={activeTab !== 'shell'}>
          <div class="tabpanel-inner">
            <ShellTab deviceApi={deviceApi} active={activeTab === 'shell'} onNotify={onNotify} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-system`} hidden={activeTab !== 'system'}>
          <div class="tabpanel-inner">
            <SystemTab deviceApi={deviceApi} active={activeTab === 'system'} onNotify={onNotify} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-dumpsys`} hidden={activeTab !== 'dumpsys'}>
          <div class="tabpanel-inner">
            <DumpsysTab deviceApi={deviceApi} active={activeTab === 'dumpsys'} onNotify={onNotify} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-files`} hidden={activeTab !== 'files'}>
          <div class="tabpanel-inner">
            <FilesTab deviceApi={deviceApi} active={activeTab === 'files'} onNotify={onNotify} onConfirm={onConfirm} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-network`} hidden={activeTab !== 'network'}>
          <div class="tabpanel-inner">
            <NetworkTab deviceApi={deviceApi} active={activeTab === 'network'} onNotify={onNotify} />
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={`${baseId}-tab-telephony`} hidden={activeTab !== 'telephony'}>
          <div class="tabpanel-inner">
            <TelephonyLogsTab
              deviceApi={deviceApi}
              active={activeTab === 'telephony'}
              onNotify={onNotify}
              onConfirm={onConfirm}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
