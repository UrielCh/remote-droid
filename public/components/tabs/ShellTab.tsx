import { h } from 'preact';
import { useEffect, useId, useState } from 'preact/hooks';
import type { ProcessEntry, RemoteDroidDeviceApi } from '../../services/RemoteDroidDeviceApi.js';

type ShellTabProps = {
  deviceApi: RemoteDroidDeviceApi;
  active: boolean;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
};

const SHELL_PRESETS: Array<{ label: string; cmd: string }> = [
  { label: 'id / whoami', cmd: 'id' },
  { label: 'Battery', cmd: 'dumpsys battery' },
  { label: 'Disk Space', cmd: 'df -h' },
  { label: 'IP Addresses', cmd: 'ip addr show' },
  { label: 'Display Size & Density', cmd: 'wm size && wm density' },
  { label: 'Android Release', cmd: 'getprop ro.build.version.release && getprop ro.product.model' },
  { label: 'Top CPU', cmd: 'top -b -n 1 | head -n 25' },
  { label: 'Users', cmd: 'pm list users' },
];

export function ShellTab({ deviceApi, active, onNotify }: ShellTabProps) {
  const baseId = useId();
  const [command, setCommand] = useState<string>('id && uname -a');
  const [sudo, setSudo] = useState<boolean>(false);
  const [runningCmd, setRunningCmd] = useState<boolean>(false);
  const [output, setOutput] = useState<string>('');
  const [history, setHistory] = useState<string[]>([]);

  const [processes, setProcesses] = useState<ProcessEntry[]>([]);
  const [psFilter, setPsFilter] = useState<string>('');
  const [loadingPs, setLoadingPs] = useState<boolean>(false);
  const [psLoadedOnce, setPsLoadedOnce] = useState<boolean>(false);

  const [cmdServices, setCmdServices] = useState<string[]>([]);
  const [svcFilter, setSvcFilter] = useState<string>('');
  const [loadingSvc, setLoadingSvc] = useState<boolean>(false);

  useEffect(() => {
    setPsLoadedOnce(false);
    setProcesses([]);
    setCmdServices([]);
    setOutput('');
  }, [deviceApi]);

  const loadPs = async (): Promise<void> => {
    setLoadingPs(true);
    try {
      const list = await deviceApi.getProcesses();
      setProcesses(list);
      setPsLoadedOnce(true);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingPs(false);
    }
  };

  const loadCmdServices = async (): Promise<void> => {
    setLoadingSvc(true);
    try {
      const svcs = await deviceApi.getCmdServices();
      setCmdServices(svcs);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setLoadingSvc(false);
    }
  };

  useEffect(() => {
    if (active && !psLoadedOnce && !loadingPs) {
      void loadPs();
    }
  }, [active, psLoadedOnce, deviceApi]);

  const executeShell = async (cmdToRun: string): Promise<void> => {
    const trimmed = cmdToRun.trim();
    if (!trimmed) return;
    setRunningCmd(true);
    try {
      const res = await deviceApi.execOut(trimmed, sudo);
      setOutput(`$ ${sudo ? 'su -c ' : ''}${trimmed}\n${res || '(empty stdout)'}`);
      setHistory((prev) => [trimmed, ...prev.filter((c) => c !== trimmed)].slice(0, 8));
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setRunningCmd(false);
    }
  };

  const filteredPs = processes.filter((p) => {
    if (!psFilter.trim()) return true;
    const q = psFilter.toLowerCase();
    return (
      (p.NAME || '').toLowerCase().includes(q) ||
      (p.USER || '').toLowerCase().includes(q) ||
      String(p.PID || '').includes(q)
    );
  });

  const filteredSvcs = cmdServices.filter((s) => !svcFilter.trim() || s.toLowerCase().includes(svcFilter.toLowerCase()));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <section class="card" aria-labelledby={`${baseId}-shell-h`}>
        <div class="card-header">
          <h3 id={`${baseId}-shell-h`} class="card-title">
            ADB Shell Console (POST /exec-out)
          </h3>
          {output && (
            <div class="chip-row">
              <button
                type="button"
                class="btn btn-sm"
                onClick={() => {
                  void navigator.clipboard?.writeText(output);
                  onNotify('info', 'Copied shell output');
                }}
              >
                Copy Output
              </button>
              <button type="button" class="btn btn-sm" onClick={() => setOutput('')}>
                Clear
              </button>
            </div>
          )}
        </div>

        <div class="chip-row">
          {SHELL_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              class="btn btn-sm"
              disabled={runningCmd}
              onClick={() => {
                setCommand(preset.cmd);
                void executeShell(preset.cmd);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void executeShell(command);
          }}
          class="form-row"
        >
          <div class="field" style={{ flex: 1 }}>
            <label for={`${baseId}-cmd`}>Shell command</label>
            <input
              id={`${baseId}-cmd`}
              type="text"
              class="input mono"
              value={command}
              onInput={(e) => setCommand((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
          <label class="checkbox-label">
            <input
              type="checkbox"
              checked={sudo}
              onChange={(e) => setSudo((e.currentTarget as HTMLInputElement).checked)}
            />
            <span>sudo (root)</span>
          </label>
          <button type="submit" class="btn btn-primary btn-sm" disabled={runningCmd || !command.trim()}>
            {runningCmd ? 'Running…' : 'Execute'}
          </button>
        </form>

        {history.length > 0 && (
          <div class="chip-row" style={{ alignItems: 'center' }}>
            <span class="muted">Recent:</span>
            {history.map((hCmd) => (
              <button
                key={hCmd}
                type="button"
                class="btn btn-sm mono"
                onClick={() => {
                  setCommand(hCmd);
                  void executeShell(hCmd);
                }}
              >
                {hCmd.length > 28 ? `${hCmd.slice(0, 28)}…` : hCmd}
              </button>
            ))}
          </div>
        )}

        <pre role="region" aria-label="Shell stdout output" tabIndex={0} class="terminal-block">
          <code>{output || '# Run any shell command above to view stdout.'}</code>
        </pre>
      </section>

      <section class="card" aria-labelledby={`${baseId}-ps-h`}>
        <div class="card-header">
          <h3 id={`${baseId}-ps-h`} class="card-title">
            Running Processes — GET /ps ({filteredPs.length}/{processes.length})
          </h3>
          <button type="button" class="btn btn-sm" disabled={loadingPs} onClick={() => void loadPs()}>
            {loadingPs ? 'Refreshing…' : 'Refresh ps'}
          </button>
        </div>

        <search>
          <div class="field">
            <label for={`${baseId}-ps-filter`}>Filter by PID, user, or process name</label>
            <input
              id={`${baseId}-ps-filter`}
              type="search"
              class="input mono"
              placeholder="com.android, system, surfaceflinger…"
              value={psFilter}
              onInput={(e) => setPsFilter((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
        </search>

        <div tabIndex={0} role="region" aria-labelledby={`${baseId}-ps-cap`} class="table-wrapper">
          <table
            class="data-table"
            style={
              {
                '--label-2': '"User"',
                '--label-3': '"RSS"',
                '--label-4': '"Name"',
              } as Record<string, string>
            }
          >
            <caption id={`${baseId}-ps-cap`}>Active Android processes (ps -A)</caption>
            <thead>
              <tr>
                <th scope="col">PID</th>
                <th scope="col">User</th>
                <th scope="col">RSS</th>
                <th scope="col">Process Name</th>
              </tr>
            </thead>
            <tbody>
              {filteredPs.slice(0, 250).map((proc, idx) => (
                <tr key={proc.PID ?? idx}>
                  <th scope="row">{proc.PID ?? '-'}</th>
                  <td class="mono">{proc.USER || '-'}</td>
                  <td class="mono">{proc.RSS ?? '-'}</td>
                  <td class="mono">{proc.NAME || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card" aria-labelledby={`${baseId}-svc-h`}>
        <div class="card-header">
          <h3 id={`${baseId}-svc-h`} class="card-title">
            Android cmd Services — GET /cmd ({cmdServices.length})
          </h3>
          <button type="button" class="btn btn-sm" disabled={loadingSvc} onClick={() => void loadCmdServices()}>
            {loadingSvc ? 'Loading…' : cmdServices.length ? 'Refresh Services' : 'Load cmd -l'}
          </button>
        </div>
        {cmdServices.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <search>
              <div class="field">
                <label for={`${baseId}-svc-filter`}>Filter cmd services</label>
                <input
                  id={`${baseId}-svc-filter`}
                  type="search"
                  class="input mono"
                  value={svcFilter}
                  onInput={(e) => setSvcFilter((e.currentTarget as HTMLInputElement).value)}
                />
              </div>
            </search>
            <div class="chip-row" style={{ maxBlockSize: '12rem', overflowY: 'auto' }}>
              {filteredSvcs.slice(0, 120).map((svc) => (
                <button
                  key={svc}
                  type="button"
                  class="btn btn-sm mono"
                  onClick={() => {
                    const helpCmd = `cmd ${svc} -h`;
                    setCommand(helpCmd);
                    void executeShell(helpCmd);
                  }}
                >
                  {svc}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
