import { h, hydrate } from 'preact';
import { App } from './App.js';

hydrate(<App />, document.getElementById('app') ?? document.body);
