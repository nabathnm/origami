import { createLucideIcon } from 'lucide-react';

export const InstagramIcon = createLucideIcon('Instagram', [
  ['rect', { width: '20', height: '20', x: '2', y: '2', rx: '5', ry: '5', key: 'ig-box' }],
  ['path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z', key: 'ig-lens' }],
  ['line', { x1: '17.5', x2: '17.51', y1: '6.5', y2: '6.5', key: 'ig-dot' }],
]);

export const YoutubeIcon = createLucideIcon('Youtube', [
  [
    'path',
    {
      d: 'M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17',
      key: 'yt-box',
    },
  ],
  ['path', { d: 'm10 15 5-3-5-3v6Z', key: 'yt-play' }],
]);

export const FacebookIcon = createLucideIcon('Facebook', [
  ['circle', { cx: '12', cy: '12', r: '9.5', key: 'fb-circle' }],
  ['path', { d: 'M14.5 7.5H13a2 2 0 0 0-2 2v12', key: 'fb-stem' }],
  ['path', { d: 'M9 13.5h5', key: 'fb-bar' }],
]);

export const ThreadsIcon = createLucideIcon('Threads', [
  [
    'path',
    {
      d: 'M18.9 7.5C17.4 4.2 14.9 3 12.4 3C7.2 3 4.4 7 4.4 12C4.4 17.5 7.4 21 12.6 21C16.6 21 19.6 18.6 19.6 15.2C19.6 12.4 16.9 11.2 13.9 11.2C10.9 11.2 9.2 12.4 9.2 14.2C9.2 15.8 10.6 16.8 12.4 16.8C14.8 16.8 16.2 15.1 16.2 12.5C16.2 9.2 14.3 7.6 11.8 7.6C10.2 7.6 9 8.2 8.4 9.3',
      key: 'th-swirl',
    },
  ],
]);

export const TiktokIcon = createLucideIcon('Tiktok', [
  ['path', { d: 'M9.5 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5', key: 'tt-note' }],
]);
