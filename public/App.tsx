import { h } from 'preact';
import { useCallback, useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type DeviceDto from '../src/device/dto/Device.dto.js';
import { AuthModal } from './components/AuthModal.js';
import { ConfirmDialog, type ConfirmState } from './components/ConfirmDialog.js';
import { DeviceSidebar } from './components/DeviceSidebar.js';
import { DeviceWorkspace } from './components/DeviceWorkspace.js';
import { ToastCenter, type ToastKind, type ToastMessage } from './components/ToastCenter.js';
import { MdGridView, MdRefresh, MdShieldKey, MdSmartphone } from './icons/icons.js';
import { PhoneScreen } from './PhoneScreen.js';
import {
  ApiHttpError,
  readDocumentPrefix,
  RemoteDroidApi,
  type ServerStatus,
  type UserProfile,
} from './services/RemoteDroidApi.js';

const STORAGE_DEVICE_TOKEN = 'rdroid_device_token';
const STORAGE_JWT_TOKEN = 'rdroid_jwt_token';
const DEFAULT_PROPS_QUERY =
  'ro.product.model,ro.product.system.model,ro.product.manufacturer,ro.build.version.release,gsm.sim.operator.alpha';

export function App() {
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [deviceToken, setDeviceTokenState] = useState<string>('');
  const [jwtToken, setJwtTokenState] = useState<string>('');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const [apiBaseUrl, setApiBaseUrl] = useState<string>('');
  const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);
  const [healthOk, setHealthOk] = useState<boolean | null>(null);
  const [pingMs, setPingMs] = useState<number | null>(null);

  const [devices, setDevices] = useState<DeviceDto[]>([]);
  const [selectedSerial, setSelectedSerial] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'studio' | 'grid'>('studio');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [includeThumbnails, setIncludeThumbnails] = useState<boolean>(false);
  const [loadingDevices, setLoadingDevices] = useState<boolean>(true);
  const [trackerConnected, setTrackerConnected] = useState<boolean>(false);
  const [errorBanner, setErrorBanner] = useState<{ status?: number; message: string } | null>(null);

  const [authOpen, setAuthOpen] = useState<boolean>(false);
  const [confirmReq, setConfirmReq] = useState<ConfirmState | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastCounterRef = useRef<number>(1);

  const api = useMemo(() => {
    const client = new RemoteDroidApi(undefined, { deviceToken, jwtToken });
    return client;
  }, [deviceToken, jwtToken]);

  const defaultSwaggerUrl = useMemo(() => {
    const prefix = readDocumentPrefix() ?? '';
    return `${prefix}/api`;
  }, []);

  const notify = useCallback((kind: ToastKind, text: string) => {
    const id = toastCounterRef.current++;
    setToasts((prev) => [...prev.slice(-4), { id, kind, text }]);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setDeviceToken = useCallback((next: string) => {
    setDeviceTokenState(next);
    if (typeof window !== 'undefined') {
      if (next) window.localStorage.setItem(STORAGE_DEVICE_TOKEN, next);
      else window.localStorage.removeItem(STORAGE_DEVICE_TOKEN);
    }
  }, []);

  const setJwtToken = useCallback((next: string) => {
    setJwtTokenState(next);
    if (typeof window !== 'undefined') {
      if (next) window.localStorage.setItem(STORAGE_JWT_TOKEN, next);
      else window.localStorage.removeItem(STORAGE_JWT_TOKEN);
    }
  }, []);

  // Load persisted tokens & progressive enhancement fallbacks on client mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const savedBearer = window.localStorage.getItem(STORAGE_DEVICE_TOKEN) || '';
    const savedJwt = window.localStorage.getItem(STORAGE_JWT_TOKEN) || '';
    if (savedBearer) setDeviceTokenState(savedBearer);
    if (savedJwt) setJwtTokenState(savedJwt);
    setHydrated(true);

    // Fallback for <dialog closedby="any"> where closedBy is unsupported (e.g. Safari)
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent, dialog: HTMLDialogElement): boolean => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedDialog: HTMLDialogElement | null = null;
      const onPointerDown = (e: PointerEvent): void => {
        const target = e.target;
        if (target instanceof HTMLDialogElement && target.getAttribute('closedby') === 'any' && outside(e, target)) {
          pressedDialog = target;
        } else {
          pressedDialog = null;
        }
      };
      const onPointerUp = (e: PointerEvent): void => {
        if (pressedDialog && outside(e, pressedDialog)) {
          pressedDialog.close();
        }
        pressedDialog = null;
      };
      document.addEventListener('pointerdown', onPointerDown);
      document.addEventListener('pointerup', onPointerUp);
      return () => {
        document.removeEventListener('pointerdown', onPointerDown);
        document.removeEventListener('pointerup', onPointerUp);
      };
    }
  }, []);

  const refreshServerInfo = useCallback(async () => {
    try {
      const [base, status, health, pingRes] = await Promise.all([
        api.getApiBaseUrl(),
        api.getServerStatus().catch(async () => {
          const { nodename } = await api.getNodename();
          const prefix = await api.getPrefix();
          return {
            nodename,
            version: '',
            prefix: prefix || '/',
            swaggerUrl: `${prefix}/api`,
            authRequired: false,
            dbEnabled: false,
            adminTokenConfigured: false,
            hasUsers: false,
          } satisfies ServerStatus;
        }),
        api.getHealth().catch(() => null),
        api.ping().catch(() => null),
      ]);
      setApiBaseUrl(base);
      setServerStatus(status);
      setHealthOk(health ? health.status === 'ok' : null);
      if (pingRes) setPingMs(pingRes.latencyMs);
    } catch (err) {
      setErrorBanner({ message: err instanceof Error ? err.message : String(err) });
    }
  }, [api]);

  const refreshDevices = useCallback(
    async (withThumbs = includeThumbnails) => {
      setLoadingDevices(true);
      try {
        const base = await api.getApiBaseUrl();
        setApiBaseUrl(base);
        const list = await api.listDevices({
          prefix: DEFAULT_PROPS_QUERY,
          ...(withThumbs ? { thumbnails: 'webp', width: 120 } : {}),
        });
        setDevices(list);
        setErrorBanner(null);
        setSelectedSerial((prev) => {
          if (prev && list.some((d) => d.id === prev)) return prev;
          return list[0]?.id ?? null;
        });
      } catch (err) {
        if (err instanceof ApiHttpError && (err.status === 401 || err.status === 403)) {
          setDevices([]);
          setErrorBanner({
            status: err.status,
            message: 'Authentication required: configure a valid Device BearerToken or sign in to issue one.',
          });
        } else {
          setErrorBanner({
            message: err instanceof Error ? err.message : String(err),
          });
        }
      } finally {
        setLoadingDevices(false);
      }
    },
    [api, includeThumbnails],
  );

  useEffect(() => {
    if (!hydrated) return;
    void refreshServerInfo();
    void refreshDevices(includeThumbnails);
  }, [hydrated, refreshServerInfo, refreshDevices]);

  useEffect(() => {
    if (!hydrated || !jwtToken) return;
    void api
      .getMe()
      .then((me) => setUserProfile(me))
      .catch(() => setUserProfile(null));
  }, [hydrated, jwtToken, api]);

  // Real-time WebSocket ADB device tracker
  useEffect(() => {
    if (!hydrated) return;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const disconnect = api.connectDeviceTracker(
      () => {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          void refreshDevices(includeThumbnails);
        }, 350);
      },
      (connected) => {
        setTrackerConnected(connected);
      },
    );
    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      disconnect();
    };
  }, [hydrated, api, refreshDevices, includeThumbnails]);

  // Update document title to reflect selected device
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = selectedSerial
      ? `${selectedSerial} | Remote Droid`
      : `Remote Droid — Android Device Control`;
  }, [selectedSerial]);

  const handlePingClick = async (): Promise<void> => {
    try {
      const res = await api.ping();
      setPingMs(res.latencyMs);
      notify('info', `Server replied "${res.reply}" in ${res.latencyMs}ms`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : String(err));
    }
  };

  const handleRequestShutdown = (): void => {
    setConfirmReq({
      title: 'Shut down Remote-Droid server pod?',
      description:
        'Calling GET /apoptose will terminate the server process in 100ms. You will lose connection unless a supervisor/cluster restarts the pod.',
      confirmLabel: 'Shutdown Server Pod',
      danger: true,
      onConfirm: async () => {
        try {
          const msg = await api.apoptose();
          notify('info', msg);
        } catch (err) {
          notify('error', err instanceof Error ? err.message : String(err));
        }
      },
    });
  };

  const activeDevice = devices.find((d) => d.id === selectedSerial) || null;

  return (
    <>
      <a href="#main-workspace" class="skip-link visually-hidden">
        Skip to device workspace
      </a>

      <header class="app-header">
        <div class="brand-cluster">
          <h1 class="brand-title">
            <MdSmartphone size={22} />
            <span>Remote Droid</span>
          </h1>
          {serverStatus?.version && <span class="badge mono">v{serverStatus.version}</span>}
          {serverStatus?.nodename && <span class="badge mono">Node: {serverStatus.nodename}</span>}
          {healthOk !== null && (
            <span class={`badge ${healthOk ? 'badge-online' : 'badge-offline'}`}>
              <span class="status-dot" />
              {healthOk ? 'Healthy' : 'Degraded'}
            </span>
          )}
        </div>

        <nav class="header-actions" aria-label="Server and session controls">
          <button type="button" class="btn btn-sm" onClick={() => void handlePingClick()}>
            Ping{pingMs !== null ? ` (${pingMs}ms)` : ''}
          </button>

          {devices.length > 1 && (
            <button
              type="button"
              class={viewMode === 'grid' ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
              aria-pressed={viewMode === 'grid' ? 'true' : 'false'}
              onClick={() => setViewMode(viewMode === 'grid' ? 'studio' : 'grid')}
            >
              <MdGridView size={16} />
              {viewMode === 'grid' ? 'Grid Active' : 'All Screens'}
            </button>
          )}

          <a
            href={serverStatus?.swaggerUrl || defaultSwaggerUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-sm"
          >
            Swagger API <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            class={deviceToken || userProfile ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
            onClick={() => setAuthOpen(true)}
          >
            <MdShieldKey size={16} />
            {userProfile ? userProfile.email : deviceToken ? 'Token Active' : 'Auth / Token'}
          </button>
        </nav>
      </header>

      <div class="app-body">
        <DeviceSidebar
          devices={devices}
          selectedSerial={selectedSerial}
          viewMode={viewMode}
          trackerConnected={trackerConnected}
          loading={loadingDevices}
          searchQuery={searchQuery}
          includeThumbnails={includeThumbnails}
          onSearchChange={setSearchQuery}
          onToggleThumbnails={(enabled) => {
            setIncludeThumbnails(enabled);
            void refreshDevices(enabled);
          }}
          onSelectDevice={(serial) => setSelectedSerial(serial)}
          onChangeViewMode={setViewMode}
          onRefresh={() => void refreshDevices(includeThumbnails)}
        />

        <main id="main-workspace" tabIndex={-1} class="main-workspace">
          {errorBanner && (
            <div
              role="alert"
              class="card"
              style={{ borderColor: 'var(--color-danger)', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}
            >
              <div>
                <strong>Connection / Access Notice: </strong>
                <span>{errorBanner.message}</span>
              </div>
              <div class="chip-row">
                {(errorBanner.status === 401 || errorBanner.status === 403) && (
                  <button type="button" class="btn btn-primary btn-sm" onClick={() => setAuthOpen(true)}>
                    Configure Token / Sign In
                  </button>
                )}
                <button type="button" class="btn btn-sm" onClick={() => void refreshDevices(includeThumbnails)}>
                  Retry
                </button>
              </div>
            </div>
          )}

          {loadingDevices && devices.length === 0 ? (
            <div class="card" style={{ padding: '2rem', textAlign: 'center' }}>
              <p>Connecting to Remote-Droid server and scanning ADB devices…</p>
            </div>
          ) : devices.length === 0 ? (
            <section class="card" style={{ padding: '2rem', alignItems: 'center', textAlign: 'center', gap: '0.85rem' }}>
              <MdSmartphone size={40} />
              <h2 class="card-title" style={{ fontSize: '1.15rem' }}>
                No Connected Android Devices
              </h2>
              <p class="muted" style={{ maxInlineSize: '34rem' }}>
                Plug in an Android phone with <strong>USB Debugging</strong> enabled (or connect an emulator / wireless ADB target).
                The live WebSocket tracker will detect new devices automatically.
              </p>
              <div class="chip-row">
                <button type="button" class="btn btn-primary" onClick={() => void refreshDevices(includeThumbnails)}>
                  <MdRefresh size={18} />
                  Scan Devices Now
                </button>
                <button type="button" class="btn" onClick={() => setAuthOpen(true)}>
                  <MdShieldKey size={18} />
                  Authentication & Tokens
                </button>
              </div>
            </section>
          ) : viewMode === 'grid' ? (
            <section aria-label="Multi-device live screen overview">
              <div class="device-grid-overview">
                {devices.map((d) => (
                  <PhoneScreen
                    key={d.id}
                    baseUrl={apiBaseUrl}
                    serial={d.id}
                    token={deviceToken || undefined}
                    compact
                    onSelectSerial={(serial) => {
                      setSelectedSerial(serial);
                      setViewMode('studio');
                    }}
                    onNotify={notify}
                  />
                ))}
              </div>
            </section>
          ) : activeDevice && apiBaseUrl ? (
            <DeviceWorkspace
              key={activeDevice.id}
              apiBaseUrl={apiBaseUrl}
              serial={activeDevice.id}
              token={deviceToken || undefined}
              onNotify={notify}
              onConfirm={(req) => setConfirmReq(req)}
            />
          ) : null}
        </main>
      </div>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        api={api}
        serverStatus={serverStatus}
        deviceToken={deviceToken}
        onDeviceTokenChange={(tok) => {
          setDeviceToken(tok);
          notify('info', tok ? 'Applied Device BearerToken' : 'Cleared Device BearerToken');
        }}
        jwtToken={jwtToken}
        onJwtTokenChange={setJwtToken}
        userProfile={userProfile}
        onUserProfileChange={setUserProfile}
        connectedDevices={devices}
        onNotify={notify}
        onRequestShutdown={handleRequestShutdown}
      />

      <ConfirmDialog request={confirmReq} onDismiss={() => setConfirmReq(null)} />

      <ToastCenter
        toasts={toasts}
        modalOpen={authOpen || confirmReq !== null}
        onDismiss={dismissToast}
      />
    </>
  );
}
