export function iconSvg(name, size = 18) {
  const paths = {
    spine: `<path d="M12 3c2 2.5 2 5 0 7.5S10 15.5 12 18c1 1.2 1 2.2 0 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="12" cy="5.5" r="1.4" fill="currentColor"/><circle cx="13" cy="10.2" r="1.4" fill="currentColor"/><circle cx="11" cy="14.8" r="1.4" fill="currentColor"/><circle cx="12" cy="19.2" r="1.4" fill="currentColor"/>`,
    neck: `<circle cx="12" cy="6" r="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9v4m0 0-4 3m4-3 4 3M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
    back: `<path d="M4 17c3-5 13-5 16 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><circle cx="12" cy="7" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 9.5v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    phone: `<rect x="7" y="3" width="10" height="18" rx="2.2" stroke="currentColor" stroke-width="2" fill="none"/><line x1="10.5" y1="18" x2="13.5" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    bike: `<circle cx="6.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17.5" cy="17" r="3.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M6.5 17 10 10h5l2.5 7M10 10l2.5 7H17.5M14 7h3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
    sun: `<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2m-3.2-7.2-1.4 1.4M6.6 17.4l-1.4 1.4m0-13.6 1.4 1.4m10.8 10.8 1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    moon: `<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>`,
    soundOn: `<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    soundOff: `<path d="M11 5 6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="m16 9 5 6m0-6-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    play: `<path d="M7 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/>`,
    pause: `<rect x="6.5" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1" fill="currentColor"/>`,
    reset: `<path d="M4 12a8 8 0 1 1 2.3 5.6M4 12V7m0 5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
    check: `<path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
    bell: `<path d="M18 8a6 6 0 1 0-12 0c0 6-2.5 8-2.5 8h17S18 14 18 8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/><path d="M10 19a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>`,
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${paths[name] || ''}</svg>`;
}
