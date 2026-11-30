import { h } from 'preact';

export function PageSkeleton({ children }: { children: preact.ComponentChildren }) {
  return (
    <div id="app" class="app-root">
      {children}
    </div>
  );
}
