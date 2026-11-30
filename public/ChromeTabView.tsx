import { h } from 'preact';
import { useId, useState } from 'preact/hooks';
import type { CDPListItem, RemoteDroidDeviceApi } from './services/RemoteDroidDeviceApi.js';

type ChromeTabViewProps = {
  tab: CDPListItem;
  redmoteApi: RemoteDroidDeviceApi;
  socketName?: string;
  onNotify?: (kind: 'info' | 'success' | 'error', text: string) => void;
};

export function ChromeTabView({ tab, redmoteApi, socketName = 'localabstract:chrome_devtools_remote', onNotify }: ChromeTabViewProps) {
  const baseId = useId();
  const [dump, setDump] = useState<string>('');
  const [busy, setBusy] = useState<boolean>(false);
  const [navUrl, setNavUrl] = useState<string>(tab.url || 'https://');
  const [jsExpr, setJsExpr] = useState<string>('document.title');
  const [evalResult, setEvalResult] = useState<string>('');

  const wsUrl = tab.webSocketDebuggerUrl;
  const tunneledWsUrl = wsUrl ? redmoteApi.patchWebSocketDebuggerUrl(wsUrl, socketName) : '';

  const handleDumpDom = async (): Promise<void> => {
    if (!wsUrl) return;
    setBusy(true);
    try {
      const htmlText = await redmoteApi.getCdpTest(wsUrl);
      setDump(htmlText.length > 20000 ? `${htmlText.slice(0, 20000)}\n… [truncated ${htmlText.length - 20000} chars]` : htmlText);
    } catch (err) {
      onNotify?.('error', err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleNavigate = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!wsUrl || !navUrl.trim()) return;
    setBusy(true);
    try {
      await redmoteApi.sendCdpCommand(wsUrl, 'Page.navigate', { url: navUrl.trim() }, socketName);
      onNotify?.('success', `Navigated tab to ${navUrl.trim()}`);
    } catch (err) {
      onNotify?.('error', err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  const handleEvaluate = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!wsUrl || !jsExpr.trim()) return;
    setBusy(true);
    try {
      const res = await redmoteApi.sendCdpCommand<{ result?: { value?: unknown; description?: string } }>(
        wsUrl,
        'Runtime.evaluate',
        { expression: jsExpr, returnByValue: true },
        socketName,
      );
      setEvalResult(JSON.stringify(res?.result?.value ?? res?.result?.description ?? res, null, 2));
    } catch (err) {
      onNotify?.('error', err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <article class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">{tab.title || '(Untitled tab)'}</h3>
          <p class="muted mono" style={{ wordBreak: 'break-all' }}>
            {tab.url}
          </p>
        </div>
        <span class="badge">{tab.type}</span>
      </div>

      <div class="chip-row">
        {tab.url && (
          <a href={tab.url} target="_blank" rel="noopener noreferrer" class="btn btn-sm">
            Open Target URL
          </a>
        )}
        {tunneledWsUrl && (
          <button
            type="button"
            class="btn btn-sm"
            onClick={() => {
              void navigator.clipboard?.writeText(tunneledWsUrl);
              onNotify?.('info', 'Copied tunneled CDP WebSocket URL');
            }}
          >
            Copy Tunneled WS
          </button>
        )}
        {wsUrl && (
          <button type="button" class="btn btn-sm" disabled={busy} onClick={() => void handleDumpDom()}>
            {busy ? 'Working…' : dump ? 'Refresh HTML Dump' : 'Dump DOM HTML'}
          </button>
        )}
        {dump && (
          <button type="button" class="btn btn-sm" onClick={() => setDump('')}>
            Hide Dump
          </button>
        )}
      </div>

      {wsUrl && (
        <div class="split-two">
          <form onSubmit={handleNavigate} class="form-row">
            <div class="field">
              <label for={`${baseId}-nav`}>Navigate Tab (CDP Page.navigate)</label>
              <input
                id={`${baseId}-nav`}
                type="url"
                class="input mono"
                value={navUrl}
                onInput={(e) => setNavUrl((e.currentTarget as HTMLInputElement).value)}
              />
            </div>
            <button type="submit" class="btn btn-sm btn-primary" disabled={busy}>
              Go
            </button>
          </form>

          <form onSubmit={handleEvaluate} class="form-row">
            <div class="field">
              <label for={`${baseId}-eval`}>Evaluate JS (CDP Runtime.evaluate)</label>
              <input
                id={`${baseId}-eval`}
                type="text"
                class="input mono"
                value={jsExpr}
                onInput={(e) => setJsExpr((e.currentTarget as HTMLInputElement).value)}
              />
            </div>
            <button type="submit" class="btn btn-sm btn-primary" disabled={busy}>
              Run
            </button>
          </form>
        </div>
      )}

      {evalResult && (
        <pre role="region" aria-label="JavaScript evaluation result" tabIndex={0} class="terminal-block">
          <code>{evalResult}</code>
        </pre>
      )}

      {dump && (
        <pre role="region" aria-label="DOM outerHTML dump" tabIndex={0} class="terminal-block">
          <code>{dump}</code>
        </pre>
      )}
    </article>
  );
}
