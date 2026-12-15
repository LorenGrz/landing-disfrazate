'use client';

import { useEffect } from 'react';
import { asset } from '@/lib/site';

// The taste kit's scripts, in the starter's order. They add classes, canvases and pause buttons to the
// page, so they load only after React has hydrated it: a script that ran first would leave DOM that React
// does not expect, and the hydration fallback would re-render the page over the kit's work.
const SCRIPTS = [
  'assets/system.js',
  'assets/motion/motion.js',
  'assets/layout/layout.js',
  'assets/diagrams/mount.js',
];

let started = false;

function load(rest: string[]): void {
  const [src, ...next] = rest;
  if (!src) return;
  const el = document.createElement('script');
  el.type = 'module';
  el.src = asset(src);
  el.addEventListener('load', () => load(next));
  el.addEventListener('error', () => load(next));
  document.body.appendChild(el);
}

export default function KitScripts() {
  useEffect(() => {
    // StrictMode runs effects twice in development; the kit must start once.
    if (started) return;
    started = true;
    load(SCRIPTS);
  }, []);
  return null;
}
