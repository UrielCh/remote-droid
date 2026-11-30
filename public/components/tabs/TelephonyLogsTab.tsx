import { h } from 'preact';
import { useEffect, useId, useState } from 'preact/hooks';
import type { ConfirmState } from '../ConfirmDialog.js';
import type { RemoteDroidDeviceApi, SmsItem } from '../../services/RemoteDroidDeviceApi.js';

type TelephonyLogsTabProps = {
  deviceApi: RemoteDroidDeviceApi;
  active: boolean;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
  onConfirm: (req: ConfirmState) => void;
};

export function TelephonyLogsTab({ deviceApi, active, onNotify, onConfirm }: TelephonyLogsTabProps) {
  const baseId = useId();
  const [smsList, setSmsList] = useState<SmsItem[]>([]);
  const [smsFrom, setSmsFrom] = useState<string>('');
  const [smsLoading, setSmsLoading] = useState<boolean>(false);
  const [smsError, setSmsError] = useState<string | null>(null);

  const [subInfoId, setSubInfoId] = useState<number>(1);
  const [subInfoResult, setSubInfoResult] = useState<string>('');
  const [subInfoLoading, setSubInfoLoading] = useState<boolean>(false);

  const [logSize, setLogSize] = useState<number>(50000);
  const [logs, setLogs] = useState<string>('');
  const [logsLoading, setLogsLoading] = useState<boolean>(false);
  const [autoRefreshLogs, setAutoRefreshLogs] = useState<boolean>(false);
  const [loadedOnce, setLoadedOnce] = useState<boolean>(false);

  useEffect(() => {
    setLoadedOnce(false);
    setSmsList([]);
    setSmsError(null);
    setSubInfoResult('');
    setLogs('');
  }, [deviceApi]);

  const loadLogs = async (size = logSize): Promise<void> => {
    setLogsLoading(true);
    try {
      const text = await deviceApi.getLogs(size);
      setLogs(text);
      setLoadedOnce(true);
    } catch (err) {
      setLogs(`(No server log file yet or error: ${err instanceof Error ? err.message : String(err)})`);
      setLoadedOnce(true);
    } finally {
      setLogsLoading(false);
    }
  };

  useEffect(() => {
    if (active && !loadedOnce) {
      void loadLogs(logSize);
    }
  }, [active, loadedOnce, deviceApi]);

  useEffect(() => {
    if (!active || !autoRefreshLogs) return;
    const timer = setInterval(() => {
      void loadLogs(logSize);
    }, 3000);
    return () => clearInterval(timer);
  }, [active, autoRefreshLogs, logSize, deviceApi]);

  const loadSms = async (): Promise<void> => {
    setSmsLoading(true);
    setSmsError(null);
    try {
      const items = await deviceApi.getSms(smsFrom);
      setSmsList(items);
    } catch (err) {
      setSmsError(err instanceof Error ? err.message : String(err));
    } finally {
      setSmsLoading(false);
    }
  };

  const querySubInfo = async (e: Event): Promise<void> => {
    e.preventDefault();
    setSubInfoLoading(true);
    try {
      const val = await deviceApi.getPhoneSubInfo(subInfoId);
      setSubInfoResult(`iphonesubinfo[${subInfoId}] = ${val || '(empty)'}`);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setSubInfoLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section class="card" aria-labelledby={`${baseId}-log-h`}>
        <div class="card-header">
          <h3 id={`${baseId}-log-h`} class="card-title">
            Device Action Logs (GET /log)
          </h3>
          <div class="chip-row" style={{ alignItems: 'center' }}>
            <label class="checkbox-label">
              <input
                type="checkbox"
                checked={autoRefreshLogs}
                onChange={(e) => setAutoRefreshLogs((e.currentTarget as HTMLInputElement).checked)}
              />
              <span>Auto-refresh (3s)</span>
            </label>
            <label for={`${baseId}-log-size`} class="visually-hidden">
              Max log bytes
            </label>
            <select
              id={`${baseId}-log-size`}
              class="select"
              style={{ inlineSize: 'auto', minBlockSize: '1.75rem', padding: '0.15rem 0.45rem', fontSize: '0.8125rem' }}
              value={String(logSize)}
              onChange={(e) => {
                const next = Number((e.currentTarget as HTMLSelectElement).value);
                setLogSize(next);
                void loadLogs(next);
              }}
            >
              <option value="10000">10 KB</option>
              <option value="50000">50 KB</option>
              <option value="200000">200 KB</option>
              <option value="512000">512 KB</option>
            </select>
            <button type="button" class="btn btn-sm" disabled={logsLoading} onClick={() => void loadLogs(logSize)}>
              {logsLoading ? 'Loading…' : 'Refresh'}
            </button>
          </div>
        </div>
        <pre role="region" aria-label="Device server log output" tabIndex={0} class="terminal-block">
          <code>{logs || '(No logs available yet)'}</code>
        </pre>
      </section>

      <div class="split-two">
        <section class="card" aria-labelledby={`${baseId}-sub-h`}>
          <h3 id={`${baseId}-sub-h`} class="card-title">
            PhoneSubInfo Service (GET /phonesubinfo/:id)
          </h3>
          <p class="muted">Queries raw Android iphonesubinfo binder transaction IDs (1–31, e.g. IMEI / ICCID / IMSI).</p>
          <form onSubmit={querySubInfo} class="form-row">
            <div class="field" style={{ maxInlineSize: '8rem' }}>
              <label for={`${baseId}-sub-id`}>Service ID (1–31)</label>
              <input
                id={`${baseId}-sub-id`}
                type="number"
                min={1}
                max={31}
                required
                class="input mono"
                value={String(subInfoId)}
                onInput={(e) => setSubInfoId(Number((e.currentTarget as HTMLInputElement).value))}
              />
            </div>
            <button type="submit" class="btn btn-primary btn-sm" disabled={subInfoLoading}>
              {subInfoLoading ? 'Calling…' : 'Call Service'}
            </button>
          </form>
          {subInfoResult && (
            <pre role="region" aria-label="PhoneSubInfo response" tabIndex={0} class="terminal-block">
              <code>{subInfoResult}</code>
            </pre>
          )}
        </section>

        <section class="card" aria-labelledby={`${baseId}-sms-h`}>
          <div class="card-header">
            <h3 id={`${baseId}-sms-h`} class="card-title">
              SMS Database (GET & DELETE /SMS)
            </h3>
            <button type="button" class="btn btn-primary btn-sm" disabled={smsLoading} onClick={() => void loadSms()}>
              {smsLoading ? 'Querying…' : 'Load SMS'}
            </button>
          </div>
          <p class="muted">Requires a rooted Android device with the sqlite3 binary installed.</p>
          <div class="form-row">
            <div class="field">
              <label for={`${baseId}-sms-from`}>Filter by sender address (optional)</label>
              <input
                id={`${baseId}-sms-from`}
                type="text"
                class="input mono"
                placeholder="+15551234567"
                value={smsFrom}
                onInput={(e) => setSmsFrom((e.currentTarget as HTMLInputElement).value)}
              />
            </div>
          </div>

          {smsError && (
            <div role="alert" class="badge badge-offline" style={{ padding: '0.45rem 0.65rem', borderRadius: '6px' }}>
              {smsError}
            </div>
          )}

          {smsList.length > 0 && (
            <div tabIndex={0} role="region" aria-labelledby={`${baseId}-sms-cap`} class="table-wrapper">
              <table
                class="data-table"
                style={
                  {
                    '--label-2': '"From"',
                    '--label-3': '"Message"',
                    '--label-4': '"Delete"',
                  } as Record<string, string>
                }
              >
                <caption id={`${baseId}-sms-cap`}>SMS Messages ({smsList.length})</caption>
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Address</th>
                    <th scope="col">Message</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {smsList.map((sms) => (
                    <tr key={sms._id}>
                      <th scope="row">{sms._id}</th>
                      <td class="mono">
                        <div>{sms.address}</div>
                        {sms.date ? <div class="muted">{new Date(Number(sms.date)).toLocaleString()}</div> : null}
                      </td>
                      <td>{sms.body}</td>
                      <td>
                        <button
                          type="button"
                          class="btn btn-danger btn-sm"
                          aria-label={`Delete SMS ${sms._id}`}
                          onClick={() =>
                            onConfirm({
                              title: `Delete SMS #${sms._id}?`,
                              description: `Delete message from ${sms.address} permanently from mmssms.db?`,
                              confirmLabel: 'Delete SMS',
                              danger: true,
                              onConfirm: async () => {
                                await deviceApi.deleteSms(sms._id);
                                onNotify('success', `Deleted SMS #${sms._id}`);
                                void loadSms();
                              },
                            })
                          }
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
