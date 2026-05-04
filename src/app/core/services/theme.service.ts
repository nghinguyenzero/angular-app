import { Injectable, signal, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private doc = inject(DOCUMENT);
  private _dark = signal(this.loadPreference());

  readonly dark = this._dark.asReadonly();

  constructor() {
    this.apply(this._dark());
  }

  toggle() {
    const next = !this._dark();
    this._dark.set(next);
    this.apply(next);
    try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* SSR safe */ }
  }

  private loadPreference(): boolean {
    try {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch { return false; }
  }

  private apply(dark: boolean) {
    this.doc.documentElement.classList.toggle('dark', dark);
  }
}
