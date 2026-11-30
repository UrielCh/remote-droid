import { h } from 'preact';
import { useEffect, useId, useRef, useState } from 'preact/hooks';
import type DeviceDto from '../../src/device/dto/Device.dto.js';
import type { RemoteDroidApi, ServerStatus, UserProfile } from '../services/RemoteDroidApi.js';

type AuthModalProps = {
  open: boolean;
  onClose: () => void;
  api: RemoteDroidApi;
  serverStatus: ServerStatus | null;
  deviceToken: string;
  onDeviceTokenChange: (token: string) => void;
  jwtToken: string;
  onJwtTokenChange: (token: string) => void;
  userProfile: UserProfile | null;
  onUserProfileChange: (profile: UserProfile | null) => void;
  connectedDevices: DeviceDto[];
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
  onRequestShutdown: () => void;
};

type AuthTabId = 'token' | 'account' | 'admin';

export function AuthModal({
  open,
  onClose,
  api,
  serverStatus,
  deviceToken,
  onDeviceTokenChange,
  jwtToken,
  onJwtTokenChange,
  userProfile,
  onUserProfileChange,
  connectedDevices,
  onNotify,
  onRequestShutdown,
}: AuthModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const baseId = useId();

  const [activeTab, setActiveTab] = useState<AuthTabId>('token');
  const [tokenDraft, setTokenDraft] = useState<string>(deviceToken);

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [inlineSuccess, setInlineSuccess] = useState<string | null>(null);

  const [shareEmail, setShareEmail] = useState<string>('');
  const [shareSerial, setShareSerial] = useState<string>('');

  useEffect(() => {
    setTokenDraft(deviceToken);
  }, [deviceToken]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.returnValue = '';
      setInlineError(null);
      setInlineSuccess(null);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open || !jwtToken) return;
    void (async () => {
      try {
        const me = await api.getMe();
        onUserProfileChange(me);
      } catch {
        // JWT expired or invalid
      }
    })();
  }, [open, jwtToken]);

  const handleDialogClose = (): void => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = '';
    }
    onClose();
  };

  const handleSaveBearerToken = (e: Event): void => {
    e.preventDefault();
    const cleaned = tokenDraft.trim();
    onDeviceTokenChange(cleaned);
    setInlineError(null);
    setInlineSuccess(cleaned ? 'Device BearerToken saved and active.' : 'Device BearerToken cleared.');
  };

  const handleAuthSubmit = async (e: Event): Promise<void> => {
    e.preventDefault();
    setBusy(true);
    setInlineError(null);
    setInlineSuccess(null);
    try {
      if (authMode === 'signup') {
        await api.signup(email.trim(), password);
      }
      const { access_token } = await api.signin(email.trim(), password);
      onJwtTokenChange(access_token);
      const me = await api.getMe();
      onUserProfileChange(me);
      setPassword('');
      setInlineSuccess(`Signed in as ${me.email} (${me.role}).`);
      if (me.tokens.length > 0 && !deviceToken) {
        onDeviceTokenChange(me.tokens[0]);
      }
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleIssueToken = async (): Promise<void> => {
    setBusy(true);
    setInlineError(null);
    setInlineSuccess(null);
    try {
      const { token } = await api.issueDeviceToken();
      const me = await api.getMe();
      onUserProfileChange(me);
      onDeviceTokenChange(token);
      setInlineSuccess('Issued new device BearerToken and set as active.');
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleAllowAccess = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!shareEmail.trim() || !shareSerial.trim()) return;
    setBusy(true);
    setInlineError(null);
    setInlineSuccess(null);
    try {
      const updated = await api.allowDeviceAccess(shareEmail.trim(), shareSerial.trim());
      setInlineSuccess(`Granted access to ${shareSerial.trim()} for ${shareEmail.trim()} (${updated.length} authorized devices).`);
      onNotify('success', `Shared ${shareSerial.trim()} with ${shareEmail.trim()}`);
    } catch (err) {
      setInlineError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = (): void => {
    onJwtTokenChange('');
    onUserProfileChange(null);
    setInlineSuccess('Signed out of user account.');
  };

  const tabIds: Record<AuthTabId, string> = {
    token: `${baseId}-tab-token`,
    account: `${baseId}-tab-account`,
    admin: `${baseId}-tab-admin`,
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleDialogClose}
      {...({ closedby: 'any' } as Record<string, unknown>)}
    >
      <div class="dialog-shell">
        <div class="dialog-header">
          <h1 id={titleId}>Authentication & Server Access</h1>
          <form method="dialog">
            <button type="submit" value="close" class="btn btn-sm">
              Close
            </button>
          </form>
        </div>

        {serverStatus && (
          <div class="chip-row">
            <span class={`badge ${serverStatus.authRequired ? 'badge-warn' : 'badge-online'}`}>
              {serverStatus.authRequired ? 'Auth Required' : 'Open Access Mode'}
            </span>
            <span class="badge">DB: {serverStatus.dbEnabled ? 'Redis Connected' : 'Disabled'}</span>
            {serverStatus.adminTokenConfigured && <span class="badge badge-warn">ADMIN_TOKEN Active</span>}
          </div>
        )}

        <div class="tablist-scroller" role="tablist" aria-label="Authentication sections">
          <button
            type="button"
            role="tab"
            id={tabIds.token}
            aria-selected={activeTab === 'token' ? 'true' : 'false'}
            onClick={() => setActiveTab('token')}
          >
            Device BearerToken
          </button>
          <button
            type="button"
            role="tab"
            id={tabIds.account}
            aria-selected={activeTab === 'account' ? 'true' : 'false'}
            onClick={() => setActiveTab('account')}
          >
            Account & JWT
          </button>
          <button
            type="button"
            role="tab"
            id={tabIds.admin}
            aria-selected={activeTab === 'admin' ? 'true' : 'false'}
            onClick={() => setActiveTab('admin')}
          >
            Permissions & Pod
          </button>
        </div>

        {inlineError && (
          <div role="alert" class="badge badge-offline" style={{ padding: '0.5rem 0.75rem', borderRadius: '6px' }}>
            {inlineError}
          </div>
        )}
        {inlineSuccess && (
          <div role="status" class="badge badge-online" style={{ padding: '0.5rem 0.75rem', borderRadius: '6px' }}>
            {inlineSuccess}
          </div>
        )}

        <div role="tabpanel" aria-labelledby={tabIds.token} hidden={activeTab !== 'token'}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <p class="muted">
              Device endpoints (<code>/device/*</code> and WebSockets) authenticate via a <code>BearerToken</code> issued from{' '}
              <code>PUT /user/token</code> or configured via <code>ADMIN_TOKEN</code>.
            </p>
            <form onSubmit={handleSaveBearerToken} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div class="field">
                <label for={`${baseId}-bearer`}>Active Device BearerToken</label>
                <input
                  id={`${baseId}-bearer`}
                  type="password"
                  class="input mono"
                  value={tokenDraft}
                  onInput={(e) => setTokenDraft((e.currentTarget as HTMLInputElement).value)}
                  placeholder="Paste device token or ADMIN_TOKEN"
                  autofocus
                />
              </div>
              <div class="chip-row">
                <button type="submit" class="btn btn-primary">
                  Apply Token
                </button>
                <button
                  type="button"
                  class="btn"
                  onClick={() => {
                    setTokenDraft('');
                    onDeviceTokenChange('');
                    setInlineSuccess('Cleared device BearerToken.');
                  }}
                >
                  Clear Token
                </button>
              </div>
            </form>
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={tabIds.account} hidden={activeTab !== 'account'}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {!userProfile ? (
              <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div class="chip-row">
                  <button
                    type="button"
                    class={authMode === 'signin' ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                    onClick={() => setAuthMode('signin')}
                  >
                    Sign In (/auth/signin)
                  </button>
                  <button
                    type="button"
                    class={authMode === 'signup' ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                    onClick={() => setAuthMode('signup')}
                  >
                    Create Account (/auth/signup)
                  </button>
                </div>
                <p class="muted">
                  {authMode === 'signup'
                    ? 'The first account created in Redis automatically receives the admin role.'
                    : 'Sign in with your account to inspect /user/me and issue up to 3 device tokens.'}
                </p>
                <div class="field">
                  <label for={`${baseId}-email`}>Email Address</label>
                  <input
                    id={`${baseId}-email`}
                    type="email"
                    inputMode="email"
                    autocomplete="email"
                    required
                    class="input"
                    value={email}
                    onInput={(e) => setEmail((e.currentTarget as HTMLInputElement).value)}
                  />
                </div>
                <div class="field">
                  <label for={`${baseId}-password`}>Password</label>
                  <input
                    id={`${baseId}-password`}
                    type="password"
                    autocomplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                    required
                    class="input"
                    value={password}
                    onInput={(e) => setPassword((e.currentTarget as HTMLInputElement).value)}
                  />
                </div>
                <div>
                  <button type="submit" class="btn btn-primary" disabled={busy}>
                    {busy ? 'Working...' : authMode === 'signup' ? 'Sign Up & Sign In' : 'Sign In'}
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div class="card">
                  <div class="card-header">
                    <div>
                      <strong>{userProfile.email}</strong>{' '}
                      <span class="badge badge-online">{userProfile.role}</span>
                    </div>
                    <button type="button" class="btn btn-sm" onClick={handleSignOut}>
                      Sign Out
                    </button>
                  </div>
                  <p class="muted">
                    Authorized serials:{' '}
                    <code>
                      {userProfile.role === 'admin'
                        ? '* (all devices)'
                        : userProfile.devices.length
                          ? userProfile.devices.join(', ')
                          : 'none yet'}
                    </code>
                  </p>
                </div>

                <div class="card">
                  <div class="card-header">
                    <h2 class="card-title">Device Tokens ({userProfile.tokens.length}/3)</h2>
                    <button
                      type="button"
                      class="btn btn-primary btn-sm"
                      disabled={busy || userProfile.tokens.length >= 3}
                      onClick={() => void handleIssueToken()}
                    >
                      Issue Token (PUT /user/token)
                    </button>
                  </div>
                  {userProfile.tokens.length === 0 ? (
                    <p class="muted">No device tokens issued yet. Issue one to control devices.</p>
                  ) : (
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {userProfile.tokens.map((tok, i) => (
                        <li
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '0.5rem',
                            padding: '0.35rem 0.5rem',
                            border: '1px solid var(--border-color)',
                            borderRadius: '6px',
                          }}
                        >
                          <code style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {tok.slice(0, 18)}…
                          </code>
                          <div class="chip-row">
                            <button
                              type="button"
                              class={deviceToken === tok ? 'btn btn-primary btn-sm' : 'btn btn-sm'}
                              onClick={() => {
                                onDeviceTokenChange(tok);
                                setInlineSuccess(`Activated token #${i + 1}.`);
                              }}
                            >
                              {deviceToken === tok ? 'Active' : 'Use'}
                            </button>
                            <button
                              type="button"
                              class="btn btn-sm"
                              onClick={() => {
                                void navigator.clipboard?.writeText(tok);
                                setInlineSuccess(`Copied token #${i + 1} to clipboard.`);
                              }}
                            >
                              Copy
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div role="tabpanel" aria-labelledby={tabIds.admin} hidden={activeTab !== 'admin'}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div class="card">
              <h2 class="card-title">Share Device Access (POST /user/allow)</h2>
              <p class="muted">Requires an admin JWT session. Grants a user access to a device serial (max 10 chars).</p>
              <form onSubmit={handleAllowAccess} class="form-row">
                <div class="field">
                  <label for={`${baseId}-share-email`}>User Email</label>
                  <input
                    id={`${baseId}-share-email`}
                    type="email"
                    inputMode="email"
                    autocomplete="email"
                    required
                    class="input"
                    value={shareEmail}
                    onInput={(e) => setShareEmail((e.currentTarget as HTMLInputElement).value)}
                  />
                </div>
                <div class="field">
                  <label for={`${baseId}-share-serial`}>Device Serial</label>
                  <input
                    id={`${baseId}-share-serial`}
                    type="text"
                    required
                    list={`${baseId}-serial-list`}
                    class="input mono"
                    value={shareSerial}
                    onInput={(e) => setShareSerial((e.currentTarget as HTMLInputElement).value)}
                  />
                  <datalist id={`${baseId}-serial-list`}>
                    {connectedDevices.map((d) => (
                      <option key={d.id} value={d.id} />
                    ))}
                  </datalist>
                </div>
                <button type="submit" class="btn btn-primary" disabled={busy || !jwtToken}>
                  Allow Access
                </button>
              </form>
            </div>

            <div class="card">
              <h2 class="card-title">Server Pod Control (GET /apoptose)</h2>
              <p class="muted">
                Shuts down / restarts the Remote-Droid server pod in 100ms. Requires admin wildcard device permission.
              </p>
              <div>
                <button
                  type="button"
                  class="btn btn-danger"
                  onClick={() => {
                    dialogRef.current?.close();
                    onRequestShutdown();
                  }}
                >
                  Apoptose Server Pod
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
