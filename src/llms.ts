import * as fs from 'node:fs';
import { getSwaggerPath, globalPrefixs } from './env.js';

function readVersion(): string {
  if (process.env.VERSION) return process.env.VERSION;
  try {
    const pkg = JSON.parse(fs.readFileSync('package.json', { encoding: 'utf8' })) as { version?: string };
    return pkg.version || '0.0.0';
  } catch {
    return '0.0.0';
  }
}

export function buildLlmsTxt(origin = '', prefixSegments: readonly string[] = globalPrefixs): string {
  const version = readVersion();
  const base = origin.replace(/\/$/, '');
  const prefix = prefixSegments.length ? `/${prefixSegments.join('/')}` : '';
  const apiBase = `${base}${prefix}`;
  const swaggerPath = getSwaggerPath(prefixSegments);
  const swaggerUrl = `${base}${swaggerPath}`;
  const openApiJsonUrl = `${base}${swaggerPath}-json`;
  const healthNote = prefix ? `\`GET ${prefix}/health\`, also \`GET /health\`` : '`GET /health`';
  const prefixNote = prefix ? `\`GET ${prefix}/prefix\`, also \`GET /prefix\`` : '`GET /prefix`';

  return `# Remote-droid

> Remote-droid (v${version}) is a REST and WebSocket API service to remotely control multiple Android devices over ADB, with an interactive Swagger/OpenAPI UI and a built-in Web UI.

Base API path: \`${prefix || '/'}\`

## Discovery & Documentation

- [OpenAPI JSON Schema](${openApiJsonUrl}): Machine-readable OpenAPI 3.0 specification of all endpoints, parameters, and DTOs.
- [Swagger UI](${swaggerUrl}): Interactive API documentation.
- [Server Status](${apiBase}/info/status): Returns server version, configured prefix, Swagger URL, and active authentication mode (\`authRequired\`, \`dbEnabled\`, \`adminTokenConfigured\`, \`hasUsers\`).
- [Node Name](${apiBase}/info/nodename): Returns the host/node name.
- [Health Check](${apiBase}/health): Service health status (${healthNote}).
- [Prefix Info](${apiBase}/prefix): Returns the configured \`GLOBAL_PREFIX\` (${prefixNote}).
- [Web UI](${apiBase}/): Browser interface to view and control connected Android devices.

## Authentication

Check \`GET ${prefix}/info/status\` first to see whether \`authRequired\` is \`true\` or \`false\`:

- **Open mode** (\`authRequired: false\`, when no Redis DB and no \`ADMIN_TOKEN\` are configured): All device endpoints can be called directly without an \`Authorization\` header.
- **Authenticated mode** (\`authRequired: true\`):
  1. \`POST ${prefix}/auth/signup\` — Create an account (first account becomes \`admin\`).
  2. \`POST ${prefix}/auth/signin\` — Obtain a JWT token (\`Authorization: Bearer <jwt>\`).
  3. \`PUT ${prefix}/user/token\` (with JWT) — Issue a long-lived device control Bearer token (up to 3 per account).
  4. \`POST ${prefix}/user/allow\` (admin JWT) — Grant another user access to specific device serials.
  5. Pass \`Authorization: Bearer <device-token>\` (or \`ADMIN_TOKEN\`) on all \`/device/*\` REST and WebSocket requests.

## Device Control (REST API)

Replace \`:serial\` with a device serial returned by \`GET ${prefix}/device\`.

### Discovery & System Info
- \`GET ${prefix}/device\`: List connected ADB devices (\`id\`, \`type\`, properties).
- \`GET ${prefix}/device/:serial/props\`: Get Android system properties (\`getprop\`).
- \`GET ${prefix}/device/:serial/screen-size\`: Get screen resolution and density.
- \`GET ${prefix}/device/:serial/ps\`: List running processes.
- \`GET ${prefix}/device/:serial/dumpsys\`, \`GET ${prefix}/device/:serial/dumpsys/:type\`, \`GET ${prefix}/device/:serial/dumpsys/:type/:extra\`: Query Android \`dumpsys\` services.
- \`GET ${prefix}/device/:serial/log\`: Read recent action logs for the device.

### Screen Capture
- \`GET ${prefix}/device/:serial/png\`: Capture screen as PNG (supports query params such as \`maxAge\`, \`width\`, \`height\`).
- \`GET ${prefix}/device/:serial/jpeg\`: Capture screen as JPEG.
- \`GET ${prefix}/device/:serial/webp\`: Capture screen as WebP.

### Input & Navigation
- \`POST ${prefix}/device/:serial/tap\`: Tap screen coordinates.
- \`POST ${prefix}/device/:serial/swipe\`: Swipe between two coordinates.
- \`POST ${prefix}/device/:serial/text\`: Type text on the device.
- \`POST ${prefix}/device/:serial/press/:key\`: Send an Android keyevent (e.g. \`HOME\`, \`BACK\`, \`ENTER\`, \`POWER\`).
- \`POST ${prefix}/device/:serial/rotate\`: Change screen orientation.
- \`POST ${prefix}/device/:serial/screen-power\`: Turn screen on or off.
- \`POST ${prefix}/device/:serial/notifications\`: Open or collapse the notification shade.

### Apps & Packages
- \`GET ${prefix}/device/:serial/packages\`: List installed packages.
- \`GET ${prefix}/device/:serial/cmd/package/list/packages\`: List packages via \`cmd package\`.
- \`POST ${prefix}/device/:serial/launch/:package\`: Launch an app by package name.
- \`POST ${prefix}/device/:serial/start-activity\`: Start a specific Android activity / intent.
- \`POST ${prefix}/device/:serial/force-stop/:package\`: Force-stop a package.
- \`POST ${prefix}/device/:serial/clear/:package\`: Clear app data for a package.
- \`POST ${prefix}/device/:serial/install\` / \`POST ${prefix}/device/:serial/install-apk\`: Install an APK.
- \`DELETE ${prefix}/device/:serial/package/:package\`: Uninstall a package.

### Shell, Settings, Files & Clipboard
- \`POST ${prefix}/device/:serial/exec-out\`: Execute a shell command on the device and return its output.
- \`GET ${prefix}/device/:serial/cmd\`: Run Android \`cmd\` commands.
- \`GET ${prefix}/device/:serial/settings/:namespace\` / \`PUT ${prefix}/device/:serial/settings/:namespace/:key\`: Read or write Android settings (\`system\`, \`secure\`, \`global\`).
- \`GET ${prefix}/device/:serial/files\`: List files on the device.
- \`GET ${prefix}/device/:serial/files/download\`: Download a file from the device.
- \`POST ${prefix}/device/:serial/files/upload\`: Upload a file to the device.
- \`DELETE ${prefix}/device/:serial/files\`: Delete a file on the device.
- \`GET ${prefix}/device/:serial/clipboard\` / \`POST ${prefix}/device/:serial/past\`: Read or paste clipboard content.

### Connectivity, SMS & Forwarding
- \`POST ${prefix}/device/:serial/wifi\`: Enable or disable Wi-Fi.
- \`POST ${prefix}/device/:serial/data\`: Enable or disable mobile data.
- \`POST ${prefix}/device/:serial/airplane\`: Enable or disable airplane mode.
- \`POST ${prefix}/device/:serial/reboot\`: Reboot the device.
- \`GET ${prefix}/device/:serial/phonesubinfo/:id\`: Query \`iphonesubinfo\` service.
- \`GET ${prefix}/device/:serial/SMS\` / \`DELETE ${prefix}/device/:serial/SMS/:id\`: Read or delete SMS (rooted device required).
- \`GET ${prefix}/device/:serial/fw/:remote/*path\`: Forward an HTTP GET request to a port/socket inside the device.

## Real-Time WebSockets

- \`ws://<host>${prefix}/device\`: Track devices coming online and offline in real time (\`online <serial> <type>\` / \`offline <serial> <type>\`).
- \`ws://<host>${prefix}/device/:serial/\`: Real-time interactive session (touch events and screen streaming).
- \`ws://<host>${prefix}/device/:serial/fw/:remote/*path\`: Forward a WebSocket connection to a port inside the device.

## Quick Examples

\`\`\`bash
# 1. Check server status and auth mode
curl -s ${apiBase || 'http://localhost:3009'}/info/status

# 2. List connected Android devices
curl -s ${apiBase || 'http://localhost:3009'}/device

# 3. Capture a PNG screenshot
curl -s ${apiBase || 'http://localhost:3009'}/device/<SERIAL>/png -o screen.png

# 4. Run a shell command on a device
curl -s -X POST ${apiBase || 'http://localhost:3009'}/device/<SERIAL>/exec-out \\
  -H "Content-Type: application/json" \\
  -d '{"cmd": "getprop ro.product.model"}'
\`\`\`

## Optional

- [Source Code (GitHub)](https://github.com/UrielCh/remote-droid)
- [Docker Hub Image](https://hub.docker.com/r/urielch/remote-droid)
`;
}
