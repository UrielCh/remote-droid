import { h } from 'preact';
import { useId } from 'preact/hooks';
import type DeviceDto from '../../src/device/dto/Device.dto.js';
import { MdGridView, MdRefresh, MdSmartphone } from '../icons/icons.js';

type DeviceSidebarProps = {
  devices: DeviceDto[];
  selectedSerial: string | null;
  viewMode: 'studio' | 'grid';
  trackerConnected: boolean;
  loading: boolean;
  searchQuery: string;
  includeThumbnails: boolean;
  onSearchChange: (q: string) => void;
  onToggleThumbnails: (enabled: boolean) => void;
  onSelectDevice: (serial: string) => void;
  onChangeViewMode: (mode: 'studio' | 'grid') => void;
  onRefresh: () => void;
};

export function DeviceSidebar({
  devices,
  selectedSerial,
  viewMode,
  trackerConnected,
  loading,
  searchQuery,
  includeThumbnails,
  onSearchChange,
  onToggleThumbnails,
  onSelectDevice,
  onChangeViewMode,
  onRefresh,
}: DeviceSidebarProps) {
  const searchInputId = useId();

  const filtered = devices.filter((d) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const model = d.props?.['ro.product.model'] || d.props?.['ro.product.system.model'] || '';
    const brand = d.props?.['ro.product.manufacturer'] || '';
    return (
      d.id.toLowerCase().includes(q) ||
      model.toLowerCase().includes(q) ||
      brand.toLowerCase().includes(q) ||
      d.type.toLowerCase().includes(q)
    );
  });

  return (
    <aside class="device-sidebar" aria-label="Connected Android devices">
      <div class="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <h2 class="card-title">Devices ({devices.length})</h2>
          <span
            class={`badge ${trackerConnected ? 'badge-online' : 'badge-warn'}`}
            aria-label={trackerConnected ? 'ADB live tracker connected' : 'ADB live tracker reconnecting'}
          >
            <span class="status-dot" />
            {trackerConnected ? 'Live' : 'Polling'}
          </span>
        </div>
        <div class="chip-row">
          <button
            type="button"
            class={viewMode === 'grid' ? 'btn btn-primary btn-sm btn-icon' : 'btn btn-sm btn-icon'}
            aria-label="Toggle multi-device grid overview"
            aria-pressed={viewMode === 'grid' ? 'true' : 'false'}
            onClick={() => onChangeViewMode(viewMode === 'grid' ? 'studio' : 'grid')}
          >
            <MdGridView size={18} />
          </button>
          <button
            type="button"
            class="btn btn-sm btn-icon"
            aria-label="Refresh connected devices"
            disabled={loading}
            onClick={onRefresh}
          >
            <MdRefresh size={18} />
          </button>
        </div>
      </div>

      <search>
        <div class="field">
          <label for={searchInputId} class="visually-hidden">
            Filter connected devices
          </label>
          <input
            id={searchInputId}
            type="search"
            class="input"
            placeholder="Filter serial or model…"
            value={searchQuery}
            onInput={(e) => onSearchChange((e.currentTarget as HTMLInputElement).value)}
          />
        </div>
      </search>

      <label class="checkbox-label">
        <input
          type="checkbox"
          checked={includeThumbnails}
          onChange={(e) => onToggleThumbnails((e.currentTarget as HTMLInputElement).checked)}
        />
        <span>Load device thumbnails</span>
      </label>

      {filtered.length === 0 ? (
        <div class="card" style={{ textAlign: 'center', padding: '1.25rem 0.75rem' }}>
          <p class="muted">
            {devices.length === 0
              ? 'No Android devices detected over ADB. Connect a device via USB or TCP/IP with USB debugging enabled.'
              : 'No devices match your filter.'}
          </p>
        </div>
      ) : (
        <ul class="device-list" role="list">
          {filtered.map((d) => {
            const model = d.props?.['ro.product.model'] || d.props?.['ro.product.system.model'] || '';
            const manufacturer = d.props?.['ro.product.manufacturer'] || '';
            const androidVer = d.props?.['ro.build.version.release'] || '';
            const operator = d.props?.['gsm.sim.operator.alpha'] || '';
            const isSelected = viewMode === 'studio' && selectedSerial === d.id;
            const isOnline = d.type === 'device' || d.type === 'emulator';

            return (
              <li key={d.id}>
                <button
                  type="button"
                  class="device-card-btn"
                  aria-current={isSelected ? 'true' : undefined}
                  onClick={() => {
                    onSelectDevice(d.id);
                    if (viewMode === 'grid') onChangeViewMode('studio');
                  }}
                >
                  {d.thumbnails ? (
                    <img
                      src={d.thumbnails}
                      alt={`Screen preview of ${d.id}`}
                      width={d.w || 40}
                      height={d.h || 68}
                      class="device-thumb"
                    />
                  ) : (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        inlineSize: '2.25rem',
                        blockSize: '3.2rem',
                        borderRadius: '6px',
                        background: 'var(--bg-subtle)',
                        flex: 'none',
                      }}
                    >
                      <MdSmartphone size={22} />
                    </span>
                  )}
                  <span class="device-meta">
                    <span class="device-serial mono">{d.id}</span>
                    <span class="device-sub">
                      {[manufacturer, model].filter(Boolean).join(' ') || d.type}
                      {androidVer ? ` • Android ${androidVer}` : ''}
                    </span>
                    <span class="chip-row" style={{ marginTop: '0.15rem' }}>
                      <span class={`badge ${isOnline ? 'badge-online' : 'badge-offline'}`}>
                        <span class="status-dot" />
                        {d.type}
                      </span>
                      {operator && <span class="badge">{operator}</span>}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
