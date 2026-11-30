import { h } from 'preact';
import { useId, useMemo, useState } from 'preact/hooks';
import type { ConfirmState } from '../ConfirmDialog.js';
import { MdAirplanemodeActive, MdWifi } from '../../icons/icons.js';
import { KeyCodesMap } from '../../services/KeyCodes.js';
import type { OnOffMode, RebootMode, RemoteDroidDeviceApi } from '../../services/RemoteDroidDeviceApi.js';

type ControlsTabProps = {
  deviceApi: RemoteDroidDeviceApi;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
  onConfirm: (req: ConfirmState) => void;
};

const QUICK_KEYS: Array<{ label: string; code: number }> = [
  { label: 'Enter (66)', code: KeyCodesMap.KEYCODE_ENTER },
  { label: 'Backspace (67)', code: KeyCodesMap.KEYCODE_DEL },
  { label: 'Tab (61)', code: KeyCodesMap.KEYCODE_TAB },
  { label: 'Escape (111)', code: KeyCodesMap.KEYCODE_ESCAPE },
  { label: 'Menu (82)', code: KeyCodesMap.KEYCODE_MENU },
  { label: 'Search (84)', code: KeyCodesMap.KEYCODE_SEARCH },
  { label: 'App Switch (187)', code: KeyCodesMap.KEYCODE_APP_SWITCH },
  { label: 'Notifications (83)', code: KeyCodesMap.KEYCODE_NOTIFICATION },
  { label: 'Settings (176)', code: KeyCodesMap.KEYCODE_SETTINGS },
  { label: 'Camera (27)', code: KeyCodesMap.KEYCODE_CAMERA },
  { label: 'Play/Pause (85)', code: KeyCodesMap.KEYCODE_MEDIA_PLAY_PAUSE },
  { label: 'Next Track (87)', code: KeyCodesMap.KEYCODE_MEDIA_NEXT },
  { label: 'Prev Track (88)', code: KeyCodesMap.KEYCODE_MEDIA_PREVIOUS },
  { label: 'Brightness + (221)', code: KeyCodesMap.KEYCODE_BRIGHTNESS_UP },
  { label: 'Brightness - (220)', code: KeyCodesMap.KEYCODE_BRIGHTNESS_DOWN },
  { label: 'Contacts (207)', code: KeyCodesMap.KEYCODE_CONTACTS },
];

const REBOOT_MODES: RebootMode[] = ['system', 'recovery', 'bootloader', 'fastboot', 'sideload'];
const ON_OFF_MODES: OnOffMode[] = ['on', 'off', 'toggleOn', 'toggleOff'];

export function ControlsTab({ deviceApi, onNotify, onConfirm }: ControlsTabProps) {
  const baseId = useId();
  const [textInput, setTextInput] = useState<string>('');
  const [textDelay, setTextDelay] = useState<number>(0);
  const [clipboardText, setClipboardText] = useState<string>('');

  const [tapPx, setTapPx] = useState<number>(50);
  const [tapPy, setTapPy] = useState<number>(50);
  const [tapDuration, setTapDuration] = useState<number>(0);

  const [swipePx1, setSwipePx1] = useState<number>(50);
  const [swipePy1, setSwipePy1] = useState<number>(75);
  const [swipePx2, setSwipePx2] = useState<number>(50);
  const [swipePy2, setSwipePy2] = useState<number>(25);
  const [swipeDuration, setSwipeDuration] = useState<number>(400);

  const [selectedKeyName, setSelectedKeyName] = useState<string>('KEYCODE_HOME');
  const [rebootMode, setRebootMode] = useState<RebootMode>('system');
  const [busy, setBusy] = useState<boolean>(false);

  const allKeyEntries = useMemo(
    () =>
      (Object.entries(KeyCodesMap) as Array<[string, number]>)
        .filter(([, code]) => code >= 1)
        .sort((a, b) => a[0].localeCompare(b[0])),
    [],
  );

  const runAction = async (label: string, fn: () => Promise<unknown>): Promise<void> => {
    setBusy(true);
    try {
      await fn();
      onNotify('success', label);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div class="split-two">
        <section class="card" aria-labelledby={`${baseId}-text-h`}>
          <h3 id={`${baseId}-text-h`} class="card-title">
            Type Text (POST /text)
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!textInput) return;
              void runAction('Sent text to device', async () => {
                await deviceApi.writeText(textInput, textDelay);
                setTextInput('');
              });
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
          >
            <div class="form-row">
              <div class="field" style={{ flex: 3 }}>
                <label for={`${baseId}-text`}>Text to type</label>
                <input
                  id={`${baseId}-text`}
                  type="text"
                  class="input"
                  placeholder="Hello Android…"
                  value={textInput}
                  onInput={(e) => setTextInput((e.currentTarget as HTMLInputElement).value)}
                />
              </div>
              <div class="field" style={{ flex: 1, minInlineSize: '5.5rem' }}>
                <label for={`${baseId}-delay`}>Delay (s)</label>
                <input
                  id={`${baseId}-delay`}
                  type="number"
                  min={0}
                  step={0.01}
                  class="input"
                  value={String(textDelay)}
                  onInput={(e) => setTextDelay(Number((e.currentTarget as HTMLInputElement).value))}
                />
              </div>
            </div>
            <div>
              <button type="submit" class="btn btn-primary btn-sm" disabled={busy || !textInput}>
                Type Text
              </button>
            </div>
          </form>
        </section>

        <section class="card" aria-labelledby={`${baseId}-clip-h`}>
          <h3 id={`${baseId}-clip-h`} class="card-title">
            Scrcpy Clipboard & Display (/clipboard, /past, /screen-power)
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!clipboardText) return;
              void runAction('Set device clipboard & pasted via Scrcpy', () => deviceApi.pasteClipboard(clipboardText));
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
          >
            <div class="field">
              <label for={`${baseId}-clip`}>Clipboard text</label>
              <input
                id={`${baseId}-clip`}
                type="text"
                class="input"
                placeholder="Paste URL, OTP, or password…"
                value={clipboardText}
                onInput={(e) => setClipboardText((e.currentTarget as HTMLInputElement).value)}
              />
            </div>
            <div class="chip-row">
              <button type="submit" class="btn btn-primary btn-sm" disabled={busy || !clipboardText}>
                Set & Paste
              </button>
              <button
                type="button"
                class="btn btn-sm"
                disabled={busy}
                onClick={() =>
                  void runAction('Read device clipboard via Scrcpy', async () => {
                    const { text } = await deviceApi.getClipboard();
                    setClipboardText(text);
                  })
                }
              >
                Read Clipboard
              </button>
            </div>
          </form>
          <div class="chip-row">
            <button
              type="button"
              class="btn btn-sm"
              disabled={busy}
              onClick={() => void runAction('Rotated device via Scrcpy', () => deviceApi.rotateDevice())}
            >
              Rotate Screen
            </button>
            <button
              type="button"
              class="btn btn-sm"
              disabled={busy}
              onClick={() => void runAction('Expanded notification panel', () => deviceApi.setNotificationPanel(true))}
            >
              Open Shade
            </button>
            <button
              type="button"
              class="btn btn-sm"
              disabled={busy}
              onClick={() => void runAction('Collapsed notification panel', () => deviceApi.setNotificationPanel(false))}
            >
              Close Shade
            </button>
            <button
              type="button"
              class="btn btn-sm"
              disabled={busy}
              onClick={() => void runAction('Turned physical display off (mirroring stays active)', () => deviceApi.setScreenPower(false))}
            >
              Display Off
            </button>
            <button
              type="button"
              class="btn btn-sm"
              disabled={busy}
              onClick={() => void runAction('Turned physical display on', () => deviceApi.setScreenPower(true))}
            >
              Display On
            </button>
          </div>
        </section>
      </div>

      <section class="card" aria-labelledby={`${baseId}-net-h`}>
        <h3 id={`${baseId}-net-h`} class="card-title">
          Wireless & Connectivity State (/wifi, /data, /airplane)
        </h3>
        <div class="split-two">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem', fontWeight: 600 }}>
              <MdWifi size={18} /> Wi-Fi
            </div>
            <div class="chip-row">
              {ON_OFF_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  class="btn btn-sm"
                  disabled={busy}
                  onClick={() => void runAction(`Wi-Fi → ${mode}`, () => deviceApi.setConnectivity('wifi', mode))}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 600, marginBottom: '0.35rem' }}>Mobile Data</div>
            <div class="chip-row">
              {ON_OFF_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  class="btn btn-sm"
                  disabled={busy}
                  onClick={() => void runAction(`Mobile data → ${mode}`, () => deviceApi.setConnectivity('data', mode))}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.35rem', fontWeight: 600 }}>
              <MdAirplanemodeActive size={18} /> Airplane Mode
            </div>
            <div class="chip-row">
              {ON_OFF_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  class="btn btn-sm"
                  disabled={busy}
                  onClick={() => void runAction(`Airplane mode → ${mode}`, () => deviceApi.setConnectivity('airplane', mode))}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div class="split-two">
        <section class="card" aria-labelledby={`${baseId}-dpad-h`}>
          <h3 id={`${baseId}-dpad-h`} class="card-title">
            D-Pad & KeyCode Dispatcher (POST /press/:key)
          </h3>
          <div class="dpad-grid" role="group" aria-label="Directional pad">
            <span />
            <button
              type="button"
              class="btn btn-sm"
              aria-label="D-Pad Up"
              onClick={() => void runAction('D-Pad Up', () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_UP))}
            >
              ▲
            </button>
            <span />
            <button
              type="button"
              class="btn btn-sm"
              aria-label="D-Pad Left"
              onClick={() => void runAction('D-Pad Left', () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_LEFT))}
            >
              ◀
            </button>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              aria-label="D-Pad Center OK"
              onClick={() => void runAction('D-Pad Center', () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_CENTER))}
            >
              OK
            </button>
            <button
              type="button"
              class="btn btn-sm"
              aria-label="D-Pad Right"
              onClick={() => void runAction('D-Pad Right', () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_RIGHT))}
            >
              ▶
            </button>
            <span />
            <button
              type="button"
              class="btn btn-sm"
              aria-label="D-Pad Down"
              onClick={() => void runAction('D-Pad Down', () => deviceApi.pressKey(KeyCodesMap.KEYCODE_DPAD_DOWN))}
            >
              ▼
            </button>
            <span />
          </div>

          <form
            class="form-row"
            onSubmit={(e) => {
              e.preventDefault();
              const code = KeyCodesMap[selectedKeyName as keyof typeof KeyCodesMap];
              if (code) {
                void runAction(`Pressed ${selectedKeyName} (${code})`, () => deviceApi.pressKey(code));
              }
            }}
          >
            <div class="field">
              <label for={`${baseId}-keycode`}>All Android KeyCodes (1–337)</label>
              <select
                id={`${baseId}-keycode`}
                class="select mono"
                value={selectedKeyName}
                onChange={(e) => setSelectedKeyName((e.currentTarget as HTMLSelectElement).value)}
              >
                {allKeyEntries.map(([name, code]) => (
                  <option key={name} value={name}>
                    {name} ({code})
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" class="btn btn-primary btn-sm" disabled={busy}>
              Send Key
            </button>
          </form>

          <div class="keypad-grid">
            {QUICK_KEYS.map((k) => (
              <button
                key={k.code}
                type="button"
                class="btn btn-sm"
                disabled={busy}
                onClick={() => void runAction(`Key ${k.label}`, () => deviceApi.pressKey(k.code))}
              >
                {k.label}
              </button>
            ))}
          </div>
        </section>

        <section class="card" aria-labelledby={`${baseId}-touch-h`}>
          <h3 id={`${baseId}-touch-h`} class="card-title">
            Precision Touch & Swipe (/tap, /swipe)
          </h3>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runAction(`Tapped (${tapPx}%, ${tapPy}%)`, () =>
                deviceApi.tap({ px: tapPx, py: tapPy, durartion: tapDuration }),
              );
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
          >
            <div class="form-row">
              <div class="field" style={{ minInlineSize: '5rem' }}>
                <label for={`${baseId}-tap-px`}>X (%)</label>
                <input
                  id={`${baseId}-tap-px`}
                  type="number"
                  min={0}
                  max={100}
                  class="input"
                  value={String(tapPx)}
                  onInput={(e) => setTapPx(Number((e.currentTarget as HTMLInputElement).value))}
                />
              </div>
              <div class="field" style={{ minInlineSize: '5rem' }}>
                <label for={`${baseId}-tap-py`}>Y (%)</label>
                <input
                  id={`${baseId}-tap-py`}
                  type="number"
                  min={0}
                  max={100}
                  class="input"
                  value={String(tapPy)}
                  onInput={(e) => setTapPy(Number((e.currentTarget as HTMLInputElement).value))}
                />
              </div>
              <div class="field" style={{ minInlineSize: '6rem' }}>
                <label for={`${baseId}-tap-dur`}>Hold (ms)</label>
                <input
                  id={`${baseId}-tap-dur`}
                  type="number"
                  min={0}
                  max={5000}
                  class="input"
                  value={String(tapDuration)}
                  onInput={(e) => setTapDuration(Number((e.currentTarget as HTMLInputElement).value))}
                />
              </div>
              <button type="submit" class="btn btn-primary btn-sm" disabled={busy}>
                Tap
              </button>
            </div>
          </form>

          <div class="chip-row">
            <button
              type="button"
              class="btn btn-sm"
              onClick={() => void runAction('Swiped Up', () => deviceApi.swipe({ px1: 50, py1: 78, px2: 50, py2: 22, durartion: 300 }))}
            >
              Swipe Up
            </button>
            <button
              type="button"
              class="btn btn-sm"
              onClick={() => void runAction('Swiped Down', () => deviceApi.swipe({ px1: 50, py1: 22, px2: 50, py2: 78, durartion: 300 }))}
            >
              Swipe Down
            </button>
            <button
              type="button"
              class="btn btn-sm"
              onClick={() => void runAction('Swiped Left', () => deviceApi.swipe({ px1: 82, py1: 50, px2: 18, py2: 50, durartion: 300 }))}
            >
              Swipe Left
            </button>
            <button
              type="button"
              class="btn btn-sm"
              onClick={() => void runAction('Swiped Right', () => deviceApi.swipe({ px1: 18, py1: 50, px2: 82, py2: 50, durartion: 300 }))}
            >
              Swipe Right
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void runAction(`Swiped (${swipePx1}%,${swipePy1}%) → (${swipePx2}%,${swipePy2}%)`, () =>
                deviceApi.swipe({
                  px1: swipePx1,
                  py1: swipePy1,
                  px2: swipePx2,
                  py2: swipePy2,
                  durartion: swipeDuration,
                }),
              );
            }}
            class="form-row"
          >
            <div class="field" style={{ minInlineSize: '4.2rem' }}>
              <label for={`${baseId}-sx1`}>X1%</label>
              <input
                id={`${baseId}-sx1`}
                type="number"
                min={0}
                max={100}
                class="input"
                value={String(swipePx1)}
                onInput={(e) => setSwipePx1(Number((e.currentTarget as HTMLInputElement).value))}
              />
            </div>
            <div class="field" style={{ minInlineSize: '4.2rem' }}>
              <label for={`${baseId}-sy1`}>Y1%</label>
              <input
                id={`${baseId}-sy1`}
                type="number"
                min={0}
                max={100}
                class="input"
                value={String(swipePy1)}
                onInput={(e) => setSwipePy1(Number((e.currentTarget as HTMLInputElement).value))}
              />
            </div>
            <div class="field" style={{ minInlineSize: '4.2rem' }}>
              <label for={`${baseId}-sx2`}>X2%</label>
              <input
                id={`${baseId}-sx2`}
                type="number"
                min={0}
                max={100}
                class="input"
                value={String(swipePx2)}
                onInput={(e) => setSwipePx2(Number((e.currentTarget as HTMLInputElement).value))}
              />
            </div>
            <div class="field" style={{ minInlineSize: '4.2rem' }}>
              <label for={`${baseId}-sy2`}>Y2%</label>
              <input
                id={`${baseId}-sy2`}
                type="number"
                min={0}
                max={100}
                class="input"
                value={String(swipePy2)}
                onInput={(e) => setSwipePy2(Number((e.currentTarget as HTMLInputElement).value))}
              />
            </div>
            <div class="field" style={{ minInlineSize: '5rem' }}>
              <label for={`${baseId}-sdur`}>ms</label>
              <input
                id={`${baseId}-sdur`}
                type="number"
                min={10}
                max={5000}
                class="input"
                value={String(swipeDuration)}
                onInput={(e) => setSwipeDuration(Number((e.currentTarget as HTMLInputElement).value))}
              />
            </div>
            <button type="submit" class="btn btn-primary btn-sm" disabled={busy}>
              Swipe
            </button>
          </form>

          <div style={{ borderBlockStart: '1px solid var(--border-color)', paddingBlockStart: '0.75rem', marginTop: '0.25rem' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.45rem' }}>
              Reboot Device (POST /reboot)
            </h4>
            <div class="form-row">
              <div class="field">
                <label for={`${baseId}-reboot`}>Reboot target mode</label>
                <select
                  id={`${baseId}-reboot`}
                  class="select"
                  value={rebootMode}
                  onChange={(e) => setRebootMode((e.currentTarget as HTMLSelectElement).value as RebootMode)}
                >
                  {REBOOT_MODES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                class="btn btn-danger btn-sm"
                disabled={busy}
                onClick={() =>
                  onConfirm({
                    title: `Reboot device ${deviceApi.serial}?`,
                    description: `This will immediately reboot ${deviceApi.serial} into "${rebootMode}" mode. Active streams will disconnect until the device finishes booting.`,
                    confirmLabel: `Reboot to ${rebootMode}`,
                    danger: true,
                    onConfirm: () => runAction(`Rebooting ${deviceApi.serial} (${rebootMode})`, () => deviceApi.reboot(rebootMode)),
                  })
                }
              >
                Reboot…
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
