import { h } from 'preact';
import { render } from 'preact-render-to-string';
import { writeFileSync } from 'node:fs';
import { PageSkeleton } from './PageSkeleton.js';
import { App } from './App.js';

const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="color-scheme" content="light dark"><title>Remote Droid — Android Device Control</title><link rel="stylesheet" href="/styles.css"></head><body>${render(<PageSkeleton><App /></PageSkeleton>)}<script type="module" src="/client.js"></script></body></html>`;
writeFileSync('public/index.html', html);
