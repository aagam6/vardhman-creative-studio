import { UPDHAN_PIXEL_ENABLED, UPDHAN_PIXEL_ID as DATASET, UPDHAN_PIXEL_HOSTS } from '../updhanPixelFlags.js';
const ROUTES = new Set(['/vijaypataka-updhan-mahotsav', '/vijaypataka-updhan-mahotsav/registration']);
const SDK = 'https://connect.facebook.net/en_US/fbevents.js';

export function createUpdhanPixel(win, doc, enabled) {
  let ownedPixel;
  let lastPath;
  let consent = false;
  const receipts = new Set();

  function track(event, data) {
    if (!consent || !ownedPixel || win.fbq !== ownedPixel || !ROUTES.has(win.location.pathname)) return;
    data ? ownedPixel('trackSingle', DATASET, event, data) : ownedPixel('trackSingle', DATASET, event);
  }

  return {
    sync(granted, path) {
      consent = enabled && granted && ROUTES.has(path);
      if (!consent) {
        lastPath = undefined;
        return;
      }
      if (!ownedPixel) {
        ownedPixel = win.fbq || win._fbq;
        if (!ownedPixel) {
          const pixel = function (...args) {
            if (pixel.callMethod) pixel.callMethod(...args);
            else pixel.queue.push(args);
          };
          Object.assign(pixel, {queue: [], push: pixel, loaded: true, version: '2.0'});
          win.fbq = win._fbq = ownedPixel = pixel;
          const script = doc.createElement('script');
          script.async = true;
          script.src = SDK;
          doc.head.appendChild(script);
        }
        ownedPixel('set', 'autoConfig', false, DATASET);
        ownedPixel('init', DATASET);
      }
      if (lastPath === path) return;
      lastPath = path;
      track('PageView');
      if (path.endsWith('/registration')) track('ViewContent', {content_name: 'Registration', content_category: 'Event'});
    },
    contact() {
      track('Contact', {content_name: 'Registration', content_category: 'Event'});
    },
    saved(receiptId) {
      if (!consent || !ownedPixel || !receiptId || receipts.has(receiptId) ||
          win.location.pathname !== '/vijaypataka-updhan-mahotsav/registration') return;
      receipts.add(receiptId);
      track('Lead', {content_name: 'Application', content_category: 'Event'});
    },
  };
}

let browserPixel;
export function updhanPixel() {
  return browserPixel ??= createUpdhanPixel(window, document,
    import.meta.env.PROD && UPDHAN_PIXEL_ENABLED && UPDHAN_PIXEL_HOSTS.includes(window.location.hostname));
}
