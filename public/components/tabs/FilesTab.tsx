import { h } from 'preact';
import { useEffect, useId, useState } from 'preact/hooks';
import type { ConfirmState } from '../ConfirmDialog.js';
import { MdFolder, MdInsertDriveFile } from '../../icons/icons.js';
import type { DeviceFileItem, RemoteDroidDeviceApi } from '../../services/RemoteDroidDeviceApi.js';

type FilesTabProps = {
  deviceApi: RemoteDroidDeviceApi;
  active: boolean;
  onNotify: (kind: 'info' | 'success' | 'error', text: string) => void;
  onConfirm: (req: ConfirmState) => void;
};

const QUICK_PATHS = ['/sdcard', '/sdcard/Download', '/sdcard/DCIM/Camera', '/sdcard/Pictures', '/data/local/tmp'];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function parentDir(path: string): string {
  const cleaned = path.replace(/\/+$/, '');
  const idx = cleaned.lastIndexOf('/');
  if (idx <= 0) return '/';
  return cleaned.slice(0, idx);
}

export function FilesTab({ deviceApi, active, onNotify, onConfirm }: FilesTabProps) {
  const baseId = useId();
  const [currentPath, setCurrentPath] = useState<string>('/sdcard');
  const [pathInput, setPathInput] = useState<string>('/sdcard');
  const [files, setFiles] = useState<DeviceFileItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadedOnce, setLoadedOnce] = useState<boolean>(false);
  const [uploadTarget, setUploadTarget] = useState<File | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  useEffect(() => {
    setLoadedOnce(false);
    setFiles([]);
    setCurrentPath('/sdcard');
    setPathInput('/sdcard');
  }, [deviceApi]);

  const browseTo = async (dirPath: string): Promise<void> => {
    const normalized = dirPath.trim() || '/sdcard';
    setLoading(true);
    try {
      const list = await deviceApi.listFiles(normalized);
      setCurrentPath(normalized);
      setPathInput(normalized);
      setFiles(list);
      setLoadedOnce(true);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (active && !loadedOnce && !loading) {
      void browseTo('/sdcard');
    }
  }, [active, loadedOnce, deviceApi]);

  const handleDownload = async (item: DeviceFileItem): Promise<void> => {
    try {
      const blob = await deviceApi.downloadFileBlob(item.path);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = item.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      onNotify('success', `Downloaded ${item.name}`);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    }
  };

  const handleUpload = async (e: Event): Promise<void> => {
    e.preventDefault();
    if (!uploadTarget) return;
    setUploading(true);
    const dest = `${currentPath.replace(/\/+$/, '')}/${uploadTarget.name}`;
    try {
      await deviceApi.uploadFile(dest, uploadTarget);
      onNotify('success', `Uploaded ${uploadTarget.name} to ${currentPath}`);
      setUploadTarget(null);
      void browseTo(currentPath);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : String(err));
    } finally {
      setUploading(false);
    }
  };

  return (
    <section class="card" aria-labelledby={`${baseId}-h`}>
      <div class="card-header">
        <h3 id={`${baseId}-h`} class="card-title">
          ADB File Explorer (/files)
        </h3>
        <div class="chip-row">
          <button
            type="button"
            class="btn btn-sm"
            disabled={loading || currentPath === '/'}
            onClick={() => void browseTo(parentDir(currentPath))}
          >
            ↑ Up Directory
          </button>
          <button type="button" class="btn btn-sm" disabled={loading} onClick={() => void browseTo(currentPath)}>
            {loading ? 'Loading…' : 'Refresh'}
          </button>
        </div>
      </div>

      <div class="chip-row">
        {QUICK_PATHS.map((p) => (
          <button
            key={p}
            type="button"
            class={currentPath === p ? 'btn btn-primary btn-sm mono' : 'btn btn-sm mono'}
            onClick={() => void browseTo(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <div class="split-two">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void browseTo(pathInput);
          }}
          class="form-row"
        >
          <div class="field">
            <label for={`${baseId}-path`}>Directory Path</label>
            <input
              id={`${baseId}-path`}
              type="text"
              class="input mono"
              value={pathInput}
              onInput={(e) => setPathInput((e.currentTarget as HTMLInputElement).value)}
            />
          </div>
          <button type="submit" class="btn btn-primary btn-sm" disabled={loading}>
            Go
          </button>
        </form>

        <form onSubmit={handleUpload} class="form-row">
          <div class="field">
            <label for={`${baseId}-upload`}>Push file into {currentPath}</label>
            <input
              id={`${baseId}-upload`}
              type="file"
              class="input"
              onChange={(e) => setUploadTarget((e.currentTarget as HTMLInputElement).files?.[0] ?? null)}
            />
          </div>
          <button type="submit" class="btn btn-primary btn-sm" disabled={uploading || !uploadTarget}>
            {uploading ? 'Pushing…' : 'Upload'}
          </button>
        </form>
      </div>

      <div tabIndex={0} role="region" aria-labelledby={`${baseId}-cap`} class="table-wrapper">
        <table
          class="data-table"
          style={
            {
              '--label-2': '"Size"',
              '--label-3': '"Modified"',
              '--label-4': '"Actions"',
            } as Record<string, string>
          }
        >
          <caption id={`${baseId}-cap`}>
            Contents of {currentPath} ({files.length} items)
          </caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Size</th>
              <th scope="col">Modified</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {files.map((item) => (
              <tr key={item.path}>
                <th scope="row">
                  {item.isDirectory ? (
                    <button
                      type="button"
                      class="btn btn-sm mono"
                      onClick={() => void browseTo(item.path)}
                    >
                      <MdFolder size={16} />
                      {item.name}/
                    </button>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MdInsertDriveFile size={16} />
                      {item.name}
                    </span>
                  )}
                </th>
                <td class="mono">{item.isDirectory ? 'DIR' : formatBytes(item.size)}</td>
                <td class="mono">{item.mtime.slice(0, 19).replace('T', ' ')}</td>
                <td>
                  <div class="chip-row">
                    {!item.isDirectory && (
                      <button
                        type="button"
                        class="btn btn-sm"
                        aria-label={`Download ${item.name}`}
                        onClick={() => void handleDownload(item)}
                      >
                        Pull
                      </button>
                    )}
                    <button
                      type="button"
                      class="btn btn-danger btn-sm"
                      aria-label={`Delete ${item.name}`}
                      onClick={() =>
                        onConfirm({
                          title: `Delete ${item.name}?`,
                          description: `Permanently delete ${item.path} from ${deviceApi.serial}?`,
                          confirmLabel: 'Delete',
                          danger: true,
                          onConfirm: async () => {
                            await deviceApi.deleteFile(item.path);
                            onNotify('success', `Deleted ${item.name}`);
                            void browseTo(currentPath);
                          },
                        })
                      }
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
