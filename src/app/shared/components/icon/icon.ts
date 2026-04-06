import { Component, input, OnChanges } from '@angular/core';

const ICONS: Record<string, string> = {
  'grid':        'M3 3h7v7H3V3zm0 11h7v7H3v-7zm11-11h7v7h-7V3zm0 11h7v7h-7v-7z',
  'list':        'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  'layers':      'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  'arrow-right': 'M5 12h14M12 5l7 7-7 7',
  'credit-card': 'M2 5h20v14H2V5zm0 5h20',
  'plus-circle': 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-14v8m-4-4h8',
  'flag':        'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7',
  'bar-chart':   'M18 20V10M12 20V4M6 20v-6',
  'settings':    'M12 15a3 3 0 100-6 3 3 0 000 6zm7.071-8.485a9 9 0 010 12.728M4.929 6.515a9 9 0 000 12.728',
  'bell':        'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0',
  'search':      'M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z',
  'log-out':     'M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4m7 14l5-5-5-5m5 5H9',
  'x':           'M18 6L6 18M6 6l12 12',
  'check':       'M20 6L9 17l-5-5',
  'chevron-down':'M6 9l6 6 6-6',
  'chevron-up':  'M18 15l-6-6-6 6',
  'chevron-right':'M9 18l6-6-6-6',
  'download':    'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3',
  'filter':      'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
  'calendar':    'M3 4h18v18H3V4zm0 5h18M8 2v4m8-4v4',
  'user':        'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
  'eye':         'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zm11 3a3 3 0 100-6 3 3 0 000 6z',
  'eye-off':     'M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22',
  'lock':        'M19 11H5v11h14V11zM7 11V7a5 5 0 0110 0v4',
  'alert-circle':'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-14v4m0 4h.01',
  'refresh':     'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15',
};

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [],
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
})
export class Icon implements OnChanges {
  name = input<string>('');
  size = input<number>(10);
  strokeWidth = input<number>(1.5);

  path: string | null = null;

  ngOnChanges(): void {
    this.path = ICONS[this.name()!] ?? null;
  }
}
