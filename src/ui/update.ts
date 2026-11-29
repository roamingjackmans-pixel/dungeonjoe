// New versions for the installed app and for tabs left open (D469).
//
// The site has no service worker: every start loads index.html, which the browser may keep for 10 minutes (GitHub
// Pages' max-age). An installed app on a phone is seldom started afresh, though: the system brings the page it already
// has back from memory, and in its own window there is no reload button. So it could stay on an old version for days.
//
// Now the game asks the server which version is current (version.json, written by the build, never cached): shortly
// after it starts, whenever it comes back to the screen, and every 10 minutes. Right after a start on the title screen
// it updates by itself; otherwise a banner offers "Update now" (a solo run is saved first, as Save and quit does; in
// co-op it waits until the game is over). Updating loads the page under a new address (?v=…), which no cache can
// answer with the old one.
import { btn, h, uiRoot } from './dom';

const CHECK_MS = 10 * 60_000;
/** coming back to the screen checks again, at most this often */
const RESUME_GAP_MS = 60_000;
/** after a start, a newer version found this soon updates by itself (on the title screen) */
const AUTO_WINDOW_MS = 20_000;
/** the version this tab last reloaded for: if it is still not running after that, no second automatic reload */
const TRIED_KEY = 'dj.updateTried';

/** "1.4.124" is newer than "1.4.99": compared number by number. */
export function isNewerVersion(candidate: string, current: string): boolean {
  const a = candidate.split('.').map((x) => Number.parseInt(x, 10));
  const b = current.split('.').map((x) => Number.parseInt(x, 10));
  if (a.some((x) => !Number.isFinite(x)) || b.some((x) => !Number.isFinite(x))) return false;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0);
    if (d !== 0) return d > 0;
  }
  return false;
}

/** Updates can be checked here: not the downloaded single-file copy, not a page opened from disk. */
export function updatesPossible(): boolean {
  return import.meta.env.MODE !== 'offline' && typeof location !== 'undefined' && location.protocol.startsWith('http');
}

/** The version the server has now, or null (offline, no file, unreadable). */
export async function latestVersion(): Promise<string | null> {
  if (!updatesPossible()) return null;
  try {
    const r = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) return null;
    const j = (await r.json()) as { version?: unknown };
    return typeof j.version === 'string' ? j.version : null;
  } catch {
    return null;
  }
}

/** A newer version than this one on the server, or null. */
export async function newerVersion(): Promise<string | null> {
  const v = await latestVersion();
  return v && isNewerVersion(v, __GAME_VERSION__) ? v : null;
}

/** Load version `v`: under an address no cache has, while the plain address is fetched afresh for later starts. */
export function applyUpdate(v: string): void {
  try {
    sessionStorage.setItem(TRIED_KEY, v);
  } catch {
    // storage blocked: the loop guard is lost, the update still happens
  }
  const plain = new URL(location.href);
  plain.searchParams.delete('v');
  void fetch(plain.toString(), { cache: 'reload' }).catch(() => undefined);
  const u = new URL(plain.toString());
  u.searchParams.set('v', v);
  location.replace(u.toString());
}

/** After an update the ?v=… is taken off the address again (nothing reads it). */
function tidyAddress(): void {
  const u = new URL(location.href);
  if (!u.searchParams.has('v')) return;
  u.searchParams.delete('v');
  history.replaceState(history.state, '', u.toString());
}

function triedAlready(v: string): boolean {
  try {
    return sessionStorage.getItem(TRIED_KEY) === v;
  } catch {
    return false;
  }
}

export interface UpdateHooks {
  /** the title screen is showing (an update there loses nothing) */
  onTitle: () => boolean;
  /** get ready to reload: save a solo run; false in co-op, where the banner waits until the game is over */
  leave: () => boolean;
}

let leaveHook: (() => boolean) | null = null;

/** Update to `v` now if the game can be left (a solo run is saved first); false in co-op. */
export function updateTo(v: string): boolean {
  if (leaveHook && !leaveHook()) return false;
  applyUpdate(v);
  return true;
}

/** Start checking for new versions (the normal game only, not FlashGames runs). */
export function installUpdateCheck(hooks: UpdateHooks): void {
  leaveHook = hooks.leave;
  if (!updatesPossible()) return;
  tidyAddress();
  const started = performance.now();
  let found: string | null = null;
  let lastCheck = -Infinity;
  let banner: HTMLElement | null = null;

  const showBanner = (): void => {
    if (!found) return;
    if (!banner || !banner.isConnected) {
      banner = h('div', { class: 'update-banner', 'data-testid': 'update-banner' });
      uiRoot().appendChild(banner);
    }
    const v = found;
    banner.replaceChildren(
      h('span', null, `Dungeon Joe ${v} is out.`),
      btn('Update now', () => {
        if (!updateTo(v)) banner?.replaceChildren(h('span', null, `Dungeon Joe ${v} is out: update when this co-op game is over.`), btn('OK', () => banner?.remove(), 'small'));
      }, 'small primary'),
      btn('Later', () => banner?.remove(), 'small'),
    );
  };

  const check = async (): Promise<void> => {
    lastCheck = performance.now();
    const v = await newerVersion();
    if (!v || v === found) return;
    found = v;
    // right after a start nothing is lost yet: update straight away (once, in case a cache still hands out the old one)
    if (performance.now() - started < AUTO_WINDOW_MS && hooks.onTitle() && !triedAlready(v)) {
      applyUpdate(v);
      return;
    }
    showBanner();
  };

  window.setTimeout(() => void check(), 2000);
  window.setInterval(() => {
    if (document.visibilityState === 'visible') void check();
  }, CHECK_MS);
  // an installed app brought back from memory, or a tab switched back to
  const resume = (): void => {
    if (document.visibilityState === 'visible' && performance.now() - lastCheck > RESUME_GAP_MS) void check();
  };
  document.addEventListener('visibilitychange', resume);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) void check();
  });
}
