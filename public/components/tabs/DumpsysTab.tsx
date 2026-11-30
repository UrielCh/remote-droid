import { h } from 'preact';
import { useEffect, useId, useState } from 'preact/hooks';
import type { RemoteDroidDeviceApi } from '../../services/RemoteDroidDeviceApi.js';

type DumpsysTabProps = {
  deviceApi: RemoteDroidDeviceApi;
  active: boolean;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
};

const QUICK_DUMPSYS = ['battery', 'wifi', 'display', 'activity', 'window', 'meminfo', 'cpuinfo', 'connectivity', 'power', 'package'];

export function DumpsysTab({ deviceApi, active, onNotify }: DumpsysTabProps) {
  const baseId = useId();
  const [sections, setSections] = useState<string[]>([]);
  const [loadedList, setLoadedList] = useState<boolean>(false);
  const [selectedType, setSelectedType] = useState<string>('battery');
  const [extraArg, setExtraArg] = useState<string>('');
  const [grepPattern, setGrepPattern] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [dumpText, setDumpText] = useState<string>('');

  useEffect(() => {
    setLoadedList(false);
    setSections([]);
    setDumpText('');
  }, [deviceApi]);

  const loadSections = async (): Promise<void> => {
    try {
      const list = await deviceApi.listDumpsysSections();
      setSections(list);
      setLoadedList(true);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    }
  };

  const fetchDump = async (typeToRun = selectedType, extra = extraArg, grep = grepPattern): Promise<void> => {
    if (!typeToRun.trim()) return;
    setLoading(true);
    try {
      const out = await deviceApi.getDumpsys(typeToRun.trim(), extra, grep);
      setDumpText(out || '(Empty dumpsys output)');
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (active && !loadedList) {
      void loadSections();
      void fetchDump('battery', '', '');
    }
  }, [active, loadedList, deviceApi]);

  const lineCount = dumpText ? dumpText.split('\n').length : 0;

  return (
    <section class="card" aria-labelledby={`${baseId}-h`}>
      <div class="card-header">
        <h3 id={`${baseId}-h`} class="card-title">
          Android Dumpsys Inspector (/dumpsys)
        </h3>
        <div class="chip-row">
          {dumpText && (
            <>
              <span class="badge">{lineCount} lines</span>
              <button
                type="button"
                class="btn btn-sm"
                onClick={() => {
                  void navigator.clipboard?.writeText(dumpText);
                  onNotify('info', 'Copied dumpsys output');
                }}
              >
                Copy
              </button>
              <button
                type="button"
                class="btn btn-sm"
                onClick={() => {
                  const blob = new Blob([dumpText], { type: 'text/plain;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `dumpsys-${deviceApi.serial}-${selectedType}.txt`;
                  a.click();
                  setTimeout(() => URL.revokeObjectURL(url), 1000);
                }}
              >
                Download .txt
              </button>
            </>
          )}
        </div>
      </div>

      <div class="chip-row">
        {QUICK_DUMPSYS.map((sec) => (
          <button
            key={sec}
            type="button"
            class={selectedType === sec ? 'btn btn-primary btn-sm mono' : 'btn btn-sm mono'}
            disabled={loading}
            onClick={() => {
              setSelectedType(sec);
              void fetchDump(sec, extraArg, grepPattern);
            }}
          >
            {sec}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void fetchDump();
        }}
        class="form-row"
      >
        <div class="field">
          <label for={`${baseId}-type`}>Service ({sections.length} available)</label>
          <input
            id={`${baseId}-type`}
            type="text"
            list={`${baseId}-sec-list`}
            required
            class="input mono"
            value={selectedType}
            onInput={(e) => setSelectedType((e.currentTarget as HTMLInputElement).value)}
          />
          <datalist id={`${baseId}-sec-list`}>
            {sections.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </div>

        <div class="field">
          <label for={`${baseId}-extra`}>Extra arg (optional, e.g. package)</label>
          <input
            id={`${baseId}-extra`}
            type="text"
            class="input mono"
            placeholder="com.android.chrome"
            value={extraArg}
            onInput={(e) => setExtraArg((e.currentTarget as HTMLInputElement).value)}
          />
        </div>

        <div class="field">
          <label for={`${baseId}-grep`}>Regex grep (with extra arg)</label>
          <input
            id={`${baseId}-grep`}
            type="text"
            class="input mono"
            placeholder="versionName|versionCode"
            value={grepPattern}
            onInput={(e) => setGrepPattern((e.currentTarget as HTMLInputElement).value)}
          />
        </div>

        <button type="submit" class="btn btn-primary btn-sm" disabled={loading || !selectedType.trim()}>
          {loading ? 'Dumping…' : 'Run Dumpsys'}
        </button>
      </form>

      <pre role="region" aria-label="Dumpsys output" tabIndex={0} class="terminal-block" style={{ maxBlockSize: '32rem' }}>
        <code>{dumpText || '# Select a dumpsys service above to inspect system state.'}</code>
      </pre>
    </section>
  );
}
