import { h } from 'preact';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'preact/hooks';
import {
  FaPowerOff,
  IoMdHome,
  MdFullscreen,
  MdFullscreenExit,
  MdLock,
  MdOutlineKeyboardReturn,
  MdRecentApps,
  MdRefresh,
  MdScreenshot,
  MdVolumeDown,
  MdVolumeOff,
  MdVolumeUp,
} from './icons/icons.js';
import { KeyCodesMap, type KeyCodes } from './services/KeyCodes.js';
import {
  RemoteDeviceWs,
  type ScrcpyVideoConfig,
  type ScrcpyVideoFrame,
  type StreamTransportMode,
  type WsConnectionState,
} from './services/RemoteDeviceWs.js';
import { RemoteDroidDeviceApi } from './services/RemoteDroidDeviceApi.js';

interface WebCodecsVideoFrame {
  readonly displayWidth: number;
  readonly displayHeight: number;
  close(): void;
}

interface WebCodecsDecoder {
  readonly state: 'unconfigured' | 'configured' | 'closed';
  configure(config: { codec: string; optimizeForLatency?: boolean }): void;
  decode(chunk: unknown): void;
  close(): void;
}

type WebCodecsGlobals = {
  VideoDecoder?: new (init: {
    output: (frame: WebCodecsVideoFrame) => void;
    error: (err: Error) => void;
  }) => WebCodecsDecoder;
  EncodedVideoChunk?: new (init: {
    type: 'key' | 'delta';
    timestamp: number;
    data: Uint8Array;
  }) => unknown;
};

function hasWebCodecsSupport(): boolean {
  const g = globalThis as unknown as WebCodecsGlobals;
  return typeof g.VideoDecoder === 'function' && typeof g.EncodedVideoChunk === 'function';
}

function buildAvcCodecString(conf: ScrcpyVideoConfig): string {
  if (!conf.profileIndex || !conf.levelIndex) {
    return 'avc1.42801f';
  }
  const p = conf.profileIndex.toString(16).padStart(2, '0');
  const c = (conf.constraintSet ?? 0).toString(16).padStart(2, '0');
  const l = conf.levelIndex.toString(16).padStart(2, '0');
  return `avc1.${p}${c}${l}`;
}

function prependAnnexBSpsPps(spsPps: Uint8Array, frameData: Uint8Array): Uint8Array {
  if (spsPps.byteLength === 0) return frameData;
  const startIdx = frameData[2] === 1 ? 3 : frameData[3] === 1 ? 4 : -1;
  const nalType = startIdx >= 0 && startIdx < frameData.byteLength ? frameData[startIdx] & 0x1f : 0;
  if (nalType === 7) return frameData;
  const combined = new Uint8Array(spsPps.byteLength + frameData.byteLength);
  combined.set(spsPps, 0);
  combined.set(frameData, spsPps.byteLength);
  return combined;
}

export type ScreenProps = {
  baseUrl: string;
  serial: string;
  token?: string;
  compact?: boolean;
  onSelectSerial?: (serial: string) => void;
  onNotify?: (kind: 'info' | 'success' | 'error', text: string) => void;
};

export function PhoneScreen({ baseUrl, serial, token, compact = false, onSelectSerial, onNotify }: ScreenProps) {
  const panelRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeSelectId = useId();
  const throttleSelectId = useId();
  const deviceApi = useMemo(() => new RemoteDroidDeviceApi(baseUrl, serial, token), [baseUrl, serial, token]);

  const [deviceWs, setDeviceWs] = useState<RemoteDeviceWs | null>(null);
  const [wsState, setWsState] = useState<WsConnectionState>('connecting');
  const [wsReconnectNonce, setWsReconnectNonce] = useState<number>(0);
  const [streamMode, setStreamMode] = useState<StreamTransportMode>('video');
  const [throttleMs, setThrottleMs] = useState<number>(compact ? 500 : 250);
  const [screenSize, setScreenSize] = useState<{ width: number; height: number } | null>(null);
  const [canvasAspect, setCanvasAspect] = useState<number>(0.5);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState<boolean>(false);
  const [isCssFullscreen, setIsCssFullscreen] = useState<boolean>(false);
  const [deviceModel, setDeviceModel] = useState<string>('');
  const [fps, setFps] = useState<number>(0);
  const [pointerPct, setPointerPct] = useState<{ px: number; py: number } | null>(null);
  const [capturingFormat, setCapturingFormat] = useState<string | null>(null);

  const isCardFullscreen = isNativeFullscreen || isCssFullscreen;
  const showFullControls = !compact || isCardFullscreen;

  const frameTimestampsRef = useRef<number[]>([]);
  const streamModeRef = useRef<StreamTransportMode>(streamMode);
  streamModeRef.current = streamMode;

  const updateCanvasDimensions = useCallback((width: number, height: number) => {
    const canvas = canvasRef.current;
    if (canvas && (canvas.width !== width || canvas.height !== height)) {
      canvas.width = width;
      canvas.height = height;
    }
    if (width > 0 && height > 0) {
      const nextRatio = Number((width / height).toFixed(4));
      setCanvasAspect((prev) => (prev === nextRatio ? prev : nextRatio));
    }
  }, []);

  const recordRenderedFrame = useCallback(() => {
    const now = performance.now();
    const recent = frameTimestampsRef.current.filter((t) => now - t <= 1000);
    recent.push(now);
    frameTimestampsRef.current = recent;
    setFps(recent.length);
  }, []);

  const drawBlobToCanvas = useCallback(
    (blob: Blob) => {
      const img = new window.Image();
      const objectUrl = URL.createObjectURL(blob);
      img.onload = () => {
        const canvas = canvasRef.current;
        if (canvas) {
          updateCanvasDimensions(img.width, img.height);
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0);
        }
        URL.revokeObjectURL(objectUrl);
        recordRenderedFrame();
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
      };
      img.src = objectUrl;
    },
    [recordRenderedFrame, updateCanvasDimensions],
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onFullscreenChange = (): void => {
      setIsNativeFullscreen(document.fullscreenElement === panelRef.current);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isCssFullscreen || typeof window === 'undefined') return;
    const onEsc = (e: KeyboardEvent): void => {
      if (e.key === 'Escape' && document.activeElement !== canvasRef.current) {
        setIsCssFullscreen(false);
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isCssFullscreen]);

  const handleToggleFullscreen = async (): Promise<void> => {
    const panel = panelRef.current;
    if (!panel || typeof document === 'undefined') return;
    if (document.fullscreenElement === panel) {
      await document.exitFullscreen().catch(() => undefined);
      return;
    }
    if (isCssFullscreen) {
      setIsCssFullscreen(false);
      return;
    }
    if (typeof panel.requestFullscreen === 'function') {
      try {
        await panel.requestFullscreen();
        return;
      } catch {
        // Fallback to viewport CSS fullscreen if blocked by browser/iframe policy
      }
    }
    setIsCssFullscreen(true);
  };

  useEffect(() => {
    if (!hasWebCodecsSupport()) {
      setStreamMode('mjpeg');
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [size, props] = await Promise.all([
          deviceApi.getScreenSize().catch(() => null),
          deviceApi.getProps('ro.product.model,ro.product.system.model,ro.build.version.release').catch(() => ({})),
        ]);
        if (cancelled) return;
        if (size) {
          setScreenSize(size);
          if (size.width > 0 && size.height > 0) {
            setCanvasAspect(Number((size.width / size.height).toFixed(4)));
          }
        }
        const model = props['ro.product.model'] || props['ro.product.system.model'] || '';
        const rel = props['ro.build.version.release'] || '';
        setDeviceModel([model, rel ? `Android ${rel}` : ''].filter(Boolean).join(' • '));
      } catch {
        // non-fatal metadata fetch
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [deviceApi]);

  useEffect(() => {
    if (!serial) return;
    setWsState('connecting');

    const effectiveInitialMode: StreamTransportMode =
      streamModeRef.current === 'video' && !hasWebCodecsSupport() ? 'mjpeg' : streamModeRef.current;

    let decoder: WebCodecsDecoder | null = null;
    let spsPpsBytes: Uint8Array = new Uint8Array(0);
    let awaitingKeyframe = true;

    const closeDecoder = (): void => {
      if (decoder) {
        try {
          if (decoder.state !== 'closed') decoder.close();
        } catch {
          // ignore close errors
        }
        decoder = null;
      }
      awaitingKeyframe = true;
    };

    const ensureDecoderConfigured = (conf: ScrcpyVideoConfig): void => {
      const g = globalThis as unknown as WebCodecsGlobals;
      if (!g.VideoDecoder) return;
      spsPpsBytes = conf.spsPps;
      if (!decoder || decoder.state === 'closed') {
        decoder = new g.VideoDecoder({
          output: (videoFrame: WebCodecsVideoFrame) => {
            const canvas = canvasRef.current;
            if (canvas) {
              updateCanvasDimensions(videoFrame.displayWidth, videoFrame.displayHeight);
              const ctx = canvas.getContext('2d');
              ctx?.drawImage(videoFrame as unknown as CanvasImageSource, 0, 0);
            }
            videoFrame.close();
            recordRenderedFrame();
          },
          error: () => {
            awaitingKeyframe = true;
          },
        });
      }
      try {
        decoder.configure({
          codec: buildAvcCodecString(conf),
          optimizeForLatency: true,
        });
        awaitingKeyframe = true;
      } catch {
        try {
          decoder.configure({ codec: 'avc1.42801f', optimizeForLatency: true });
          awaitingKeyframe = true;
        } catch {
          // fallback to MJPEG if codec rejected
          ws.setVideo('off');
          ws.setMjpeg('on');
          setStreamMode('mjpeg');
        }
      }
    };

    const ws = deviceApi.createDeviceWs({
      initialStreamMode: effectiveInitialMode,
      initialThrottleMs: throttleMs,
    });

    ws.onStateChange = (st) => {
      setWsState(st);
    };

    ws.onMJPEG = (blob: Blob) => {
      drawBlobToCanvas(blob);
    };

    ws.onVideoConfig = (conf: ScrcpyVideoConfig) => {
      ensureDecoderConfigured(conf);
    };

    ws.onVideoFrame = (frame: ScrcpyVideoFrame) => {
      const g = globalThis as unknown as WebCodecsGlobals;
      if (!decoder || decoder.state !== 'configured' || !g.EncodedVideoChunk) return;
      if (awaitingKeyframe) {
        if (!frame.keyframe) return;
        awaitingKeyframe = false;
      }
      const chunkBytes = frame.keyframe ? prependAnnexBSpsPps(spsPpsBytes, frame.data) : frame.data;
      try {
        const chunk = new g.EncodedVideoChunk({
          type: frame.keyframe ? 'key' : 'delta',
          timestamp: Number(frame.pts),
          data: chunkBytes,
        });
        decoder.decode(chunk);
      } catch {
        awaitingKeyframe = true;
      }
    };

    ws.onServerError = (err) => {
      if (err.includes('Scrcpy video unavailable') && streamModeRef.current === 'video') {
        setStreamMode('mjpeg');
        ws.setMjpeg('on');
      }
      onNotify?.('error', `[${serial}] ${err}`);
    };

    setDeviceWs(ws);

    return () => {
      closeDecoder();
      ws.close();
    };
  }, [deviceApi, serial, wsReconnectNonce, drawBlobToCanvas, recordRenderedFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let isDragging = false;
    let dragStart: [number, number] = [0, 0];

    const getNormalizedCoords = (clientX: number, clientY: number): [number, number] => {
      const rect = canvas.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(1, rect.width)));
      const py = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
      return [px, py];
    };

    const onMouseDown = (e: MouseEvent): void => {
      if (e.button !== 0) return;
      canvas.focus({ preventScroll: true });
      isDragging = true;
      dragStart = getNormalizedCoords(e.clientX, e.clientY);
      setPointerPct({ px: dragStart[0], py: dragStart[1] });
      deviceWs?.screenMouseDown(dragStart[0], dragStart[1]);
    };

    const onMouseMove = (e: MouseEvent): void => {
      const coords = getNormalizedCoords(e.clientX, e.clientY);
      setPointerPct({ px: coords[0], py: coords[1] });
      if (!isDragging) return;
      deviceWs?.screenMouseDrag(coords[0], coords[1]);
    };

    const finishPointerGesture = (endCoords: [number, number]): void => {
      if (!isDragging) return;
      isDragging = false;
      const sentOverWs = deviceWs?.screenMouseUp(endCoords[0], endCoords[1]) ?? false;
      if (!sentOverWs) {
        const dx = Math.abs(endCoords[0] - dragStart[0]);
        const dy = Math.abs(endCoords[1] - dragStart[1]);
        if (dx < 0.015 && dy < 0.015) {
          void deviceApi.tap({ px: dragStart[0], py: dragStart[1] }).catch((err: unknown) => {
            onNotify?.('error', err instanceof Error ? err.message : String(err));
          });
        } else {
          void deviceApi
            .swipe({
              px1: dragStart[0],
              py1: dragStart[1],
              px2: endCoords[0],
              py2: endCoords[1],
              durartion: 300,
            })
            .catch((err: unknown) => {
              onNotify?.('error', err instanceof Error ? err.message : String(err));
            });
        }
      }
    };

    const onWindowMouseUp = (e: MouseEvent): void => {
      if (!isDragging) return;
      finishPointerGesture(getNormalizedCoords(e.clientX, e.clientY));
    };

    const onMouseLeave = (): void => {
      setPointerPct(null);
    };

    const onWheel = (e: WheelEvent): void => {
      if (!deviceWs || !deviceWs.isOpen) return;
      e.preventDefault();
      const [px, py] = getNormalizedCoords(e.clientX, e.clientY);
      const vScroll = e.deltaY > 0 ? -1 : e.deltaY < 0 ? 1 : 0;
      const hScroll = e.deltaX > 0 ? -1 : e.deltaX < 0 ? 1 : 0;
      if (vScroll !== 0 || hScroll !== 0) {
        deviceWs.screenScroll(px, py, hScroll, vScroll);
      }
    };

    const onTouchStart = (e: TouchEvent): void => {
      if (e.touches.length !== 1) return;
      e.preventDefault();
      isDragging = true;
      dragStart = getNormalizedCoords(e.touches[0].clientX, e.touches[0].clientY);
      deviceWs?.screenMouseDown(dragStart[0], dragStart[1]);
    };

    const onTouchMove = (e: TouchEvent): void => {
      if (!isDragging || e.touches.length !== 1) return;
      e.preventDefault();
      const coords = getNormalizedCoords(e.touches[0].clientX, e.touches[0].clientY);
      deviceWs?.screenMouseDrag(coords[0], coords[1]);
    };

    const onTouchEnd = (e: TouchEvent): void => {
      if (!isDragging) return;
      const touch = e.changedTouches[0];
      if (!touch) {
        isDragging = false;
        return;
      }
      finishPointerGesture(getNormalizedCoords(touch.clientX, touch.clientY));
    };

    const onKeyDown = (e: KeyboardEvent): void => {
      if (deviceWs && deviceWs.isOpen) {
        deviceWs.handleKeyboardEvent(e);
      }
    };

    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('mouseup', onWindowMouseUp);
    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);
    canvas.addEventListener('keydown', onKeyDown);

    return () => {
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('wheel', onWheel);
      window.removeEventListener('mouseup', onWindowMouseUp);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('keydown', onKeyDown);
    };
  }, [deviceWs, deviceApi, onNotify]);

  const sendHardwareKey = async (keyCode: KeyCodes): Promise<void> => {
    if (deviceWs && deviceWs.isOpen) {
      deviceWs.keyPress(keyCode);
      return;
    }
    try {
      await deviceApi.pressKey(keyCode);
    } catch (err) {
      onNotify?.('error', err instanceof Error ? err.message : String(err));
    }
  };

  const handleStreamModeChange = (next: StreamTransportMode): void => {
    setStreamMode(next);
    setFps(0);
    if (!deviceWs || !deviceWs.isOpen) {
      if (next !== 'off') setWsReconnectNonce((n) => n + 1);
      return;
    }
    if (next === 'video') {
      deviceWs.setMjpeg('off');
      deviceWs.setVideo('on');
    } else if (next === 'mjpeg') {
      deviceWs.setVideo('off');
      deviceWs.setMjpeg('on');
    } else {
      deviceWs.setVideo('off');
      deviceWs.setMjpeg('off');
    }
  };

  const handleThrottleChange = (ms: number): void => {
    setThrottleMs(ms);
    deviceWs?.setThrottle(ms);
  };

  const handleCaptureSnapshot = async (format: 'png' | 'jpeg' | 'webp', download: boolean): Promise<void> => {
    setCapturingFormat(format);
    try {
      const blob = await deviceApi.captureScreenBlob(
        format,
        format === 'png' ? { maxAge: 0 } : { scall: 1, quality: 90, reload: true },
      );
      drawBlobToCanvas(blob);
      if (download) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${serial}-${Date.now()}.${format}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        onNotify?.('success', `Downloaded ${format.toUpperCase()} screenshot`);
      }
    } catch (err) {
      onNotify?.('error', err instanceof Error ? err.message : String(err));
    } finally {
      setCapturingFormat(null);
    }
  };

  const wsBadgeClass =
    wsState === 'open' ? 'badge badge-online' : wsState === 'connecting' ? 'badge badge-warn' : 'badge badge-offline';

  return (
    <section
      ref={panelRef}
      class={isCssFullscreen ? 'phone-panel phone-panel-fullscreen' : 'phone-panel'}
      aria-label={`Screen control for device ${serial}`}
    >
      <div class="card-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <strong class="mono">{serial}</strong>
            <span class={wsBadgeClass}>
              <span class="status-dot" />
              WS {wsState}
            </span>
            {streamMode !== 'off' && wsState === 'open' && <span class="badge">{fps} fps</span>}
          </div>
          <div class="muted">
            {deviceModel || 'Android Device'}
            {screenSize ? ` • ${screenSize.width}×${screenSize.height}` : ''}
          </div>
        </div>
        <div class="chip-row">
          {compact && !isCardFullscreen && onSelectSerial && (
            <button type="button" class="btn btn-primary btn-sm" onClick={() => onSelectSerial(serial)}>
              Open Studio
            </button>
          )}
          {showFullControls && (
            <button
              type="button"
              class="btn btn-sm btn-icon"
              aria-label="Reconnect live screen WebSocket"
              onClick={() => setWsReconnectNonce((n) => n + 1)}
            >
              <MdRefresh size={18} />
            </button>
          )}
          <button
            type="button"
            class={isCardFullscreen ? 'btn btn-primary btn-sm' : 'btn btn-sm btn-icon'}
            aria-label={isCardFullscreen ? `Exit fullscreen for device ${serial}` : `Make device ${serial} card fullscreen`}
            aria-pressed={isCardFullscreen ? 'true' : 'false'}
            onClick={() => void handleToggleFullscreen()}
          >
            {isCardFullscreen ? (
              <>
                <MdFullscreenExit size={18} />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <MdFullscreen size={18} />
            )}
          </button>
        </div>
      </div>

      {showFullControls && (
        <div class="form-row" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
            <label for={modeSelectId} class="muted">
              Stream:
            </label>
            <select
              id={modeSelectId}
              class="select"
              style={{ inlineSize: 'auto', minBlockSize: '1.75rem', padding: '0.15rem 0.45rem', fontSize: '0.8125rem' }}
              value={streamMode}
              onChange={(e) => handleStreamModeChange((e.currentTarget as HTMLSelectElement).value as StreamTransportMode)}
            >
              <option value="video">Scrcpy H.264</option>
              <option value="mjpeg">MJPEG</option>
              <option value="off">Paused</option>
            </select>
            <button
              type="button"
              class="btn btn-sm"
              onClick={() => {
                if (deviceWs?.isOpen) {
                  deviceWs.setMjpeg('once');
                } else {
                  void handleCaptureSnapshot('png', false);
                }
              }}
            >
              Snap
            </button>
          </div>
          {streamMode === 'mjpeg' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <label for={throttleSelectId} class="muted">
                Rate:
              </label>
              <select
                id={throttleSelectId}
                class="select"
                style={{ inlineSize: 'auto', minBlockSize: '1.75rem', padding: '0.15rem 0.45rem', fontSize: '0.8125rem' }}
                value={String(throttleMs)}
                onChange={(e) => handleThrottleChange(Number((e.currentTarget as HTMLSelectElement).value))}
              >
                <option value="50">20 fps (50ms)</option>
                <option value="100">10 fps (100ms)</option>
                <option value="250">4 fps (250ms)</option>
                <option value="500">2 fps (500ms)</option>
                <option value="1000">1 fps (1000ms)</option>
              </select>
            </div>
          )}
        </div>
      )}

      <div class="phone-stage">
        <div class="phone-bezel">
          <canvas
            ref={canvasRef}
            width={screenSize?.width || 540}
            height={screenSize?.height || 1080}
            tabIndex={0}
            aria-label={`Interactive screen of Android device ${serial}. Click, drag, or scroll with mouse wheel; focus and type to send keyboard input via Scrcpy.`}
            class="phone-canvas"
            style={{ '--canvas-ar': String(canvasAspect) } as Record<string, string>}
          />
          <div class="phone-nav-bar">
            <button
              type="button"
              class="phone-nav-btn"
              aria-label="Android Back button"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_BACK)}
            >
              <MdOutlineKeyboardReturn size={20} />
            </button>
            <button
              type="button"
              class="phone-nav-btn"
              aria-label="Android Home button"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_HOME)}
            >
              <IoMdHome size={20} />
            </button>
            <button
              type="button"
              class="phone-nav-btn"
              aria-label="Android Recent Apps button"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_APP_SWITCH)}
            >
              <MdRecentApps size={20} />
            </button>
          </div>
        </div>

        {showFullControls && (
          <div class="hardware-dock" aria-label="Hardware and Scrcpy buttons">
            <button
              type="button"
              class="btn btn-sm btn-icon"
              aria-label="Power button"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_POWER)}
            >
              <FaPowerOff size={16} />
            </button>
            <button
              type="button"
              class="btn btn-sm btn-icon"
              aria-label="Lock screen"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_LOCK)}
            >
              <MdLock size={17} />
            </button>
            <button
              type="button"
              class="btn btn-sm btn-icon"
              aria-label="Volume up"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_VOLUME_UP)}
            >
              <MdVolumeUp size={18} />
            </button>
            <button
              type="button"
              class="btn btn-sm btn-icon"
              aria-label="Volume down"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_VOLUME_DOWN)}
            >
              <MdVolumeDown size={18} />
            </button>
            <button
              type="button"
              class="btn btn-sm btn-icon"
              aria-label="Mute volume"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_VOLUME_MUTE)}
            >
              <MdVolumeOff size={18} />
            </button>
            <button
              type="button"
              class="btn btn-sm btn-icon"
              aria-label="Trigger Android screenshot key"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_SCREENSHOT)}
            >
              <MdScreenshot size={18} />
            </button>
            <button
              type="button"
              class="btn btn-sm"
              style={{ fontSize: '0.7rem', padding: '0.2rem 0.35rem' }}
              aria-label="Rotate device via Scrcpy"
              onClick={() => {
                if (!deviceWs?.rotateDevice()) {
                  void deviceApi.rotateDevice().catch((err: unknown) => {
                    onNotify?.('error', err instanceof Error ? err.message : String(err));
                  });
                }
              }}
            >
              Rotate
            </button>
            <button
              type="button"
              class="btn btn-sm"
              style={{ fontSize: '0.7rem', padding: '0.2rem 0.35rem' }}
              aria-label="Expand notification shade via Scrcpy"
              onClick={() => {
                if (!deviceWs?.setNotificationPanel(true)) {
                  void deviceApi.setNotificationPanel(true).catch((err: unknown) => {
                    onNotify?.('error', err instanceof Error ? err.message : String(err));
                  });
                }
              }}
            >
              Shade
            </button>
            <button
              type="button"
              class="btn btn-sm"
              style={{ fontSize: '0.7rem', padding: '0.2rem 0.35rem' }}
              aria-label="Wake screen"
              onClick={() => void sendHardwareKey(KeyCodesMap.KEYCODE_WAKEUP)}
            >
              Wake
            </button>
          </div>
        )}
      </div>

      {showFullControls && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <div class="chip-row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <span class="muted">Save Screenshot:</span>
            <div class="chip-row">
              <button
                type="button"
                class="btn btn-sm"
                disabled={capturingFormat !== null}
                onClick={() => void handleCaptureSnapshot('png', true)}
              >
                {capturingFormat === 'png' ? '…' : 'PNG'}
              </button>
              <button
                type="button"
                class="btn btn-sm"
                disabled={capturingFormat !== null}
                onClick={() => void handleCaptureSnapshot('jpeg', true)}
              >
                {capturingFormat === 'jpeg' ? '…' : 'JPG'}
              </button>
              <button
                type="button"
                class="btn btn-sm"
                disabled={capturingFormat !== null}
                onClick={() => void handleCaptureSnapshot('webp', true)}
              >
                {capturingFormat === 'webp' ? '…' : 'WebP'}
              </button>
            </div>
          </div>
          <div class="muted mono" style={{ minBlockSize: '1.15rem' }}>
            {pointerPct
              ? `Cursor: ${(pointerPct.px * 100).toFixed(1)}%, ${(pointerPct.py * 100).toFixed(1)}%${
                  screenSize
                    ? ` (${Math.round(pointerPct.px * screenSize.width)}, ${Math.round(pointerPct.py * screenSize.height)} px)`
                    : ''
                }`
              : 'Touch/drag, wheel-scroll, or focus canvas to type via Scrcpy.'}
          </div>
        </div>
      )}
    </section>
  );
}
