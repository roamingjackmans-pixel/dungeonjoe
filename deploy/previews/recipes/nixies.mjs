// Nixies: a tamer battle in full swing. Your Nixie (seen from behind) and the tamer's trade moves: the hand of cards
// with what each will do, the foe's next move showing above it, hits landing with their numbers, HP bars draining.
// Runs the game from its source (the Vite dev server of C:\dev\Nixies on port 5197): the dev build exposes its own
// handle (window.__nx) with a player bot. A fresh game on this browser only (nothing is signed in), a team of four
// handed over, and a battle against Coach Kyle, the Flurry Master Tamer, which the bot plays.
// The game's 3:2 screen is shown whole, at a whole-number scale, between two plain side bars.
import { serve } from '../tools.mjs';

const SRC = 'C:/dev/Nixies';
const PORT = 5197;
const URL = `http://localhost:${PORT}/games/nixies/`;

export default {
  url: URL,
  seconds: 8,
  still: 0.05,
  crop: [71, 40, 1138, 640],
  async before(ctx) {
    const stop = await serve({ command: 'npx', args: ['vite', '--port', String(PORT), '--strictPort'], cwd: SRC, url: URL });
    ctx.onDone(stop);
  },
  async setup(page) {
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: 'load' });
    await page.addStyleTag({ content: 'html,body{background:#283848!important}' });
    await page.waitForSelector('#screen');
    // New game: the dev server is cold, so ask until the name box shows
    for (let i = 0; i < 60 && !(await page.locator('.nx-panel input').count()); i++) {
      await page.keyboard.press('z');
      await page.waitForTimeout(400);
    }
    await page.locator('.nx-panel input').fill('Joe');
    await page.keyboard.press('Enter');
    for (let i = 0; i < 40 && !(await page.evaluate(() => !!window.__nx)); i++) {
      await page.keyboard.press('z');
      await page.waitForTimeout(250);
    }
    await page.evaluate(async () => {
      const nx = window.__nx;
      nx.G.save.opts.sound = 0;
      nx.G.save.opts.music = 0;
      nx.give('Squirmish', 20);
      nx.give('Rattlynx', 20);
      nx.give('Axolumen', 20);
      nx.give('Barricadillo', 20);
      await nx.warp('route3');
      await nx.waitIdle();
      nx.trainer('tamer2');
    });
    // through the tamer's entrance to the first hand of cards, then let the bot play
    await page.waitForFunction(() => window.__nx.top().kind === 'battle' && window.__nx.ow.busy, null, { timeout: 30000 });
    await page.waitForFunction(() => {
      const top = window.__nx.top();
      return top.kind === 'battle';
    }, null, { timeout: 30000 });
    // to the first hand of cards
    for (let i = 0; i < 100 && (await page.evaluate(() => window.__nx.battleMode())) !== 'pick'; i++) {
      if ((await page.evaluate(() => window.__nx.top().kind)) === 'text') await page.keyboard.press('z');
      await page.waitForTimeout(150);
    }
  },
  // the hand stays up long enough to read, the cursor moves across it, then the move a tamer would pick is played
  async during(page, until) {
    while (Date.now() < until) {
      const mode = await page.evaluate(() => window.__nx.battleMode());
      if (mode === 'pick') {
        await page.waitForTimeout(700);
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(450);
        await page.evaluate(() => window.__nx.playSmart());
      } else if (mode === null && (await page.evaluate(() => window.__nx.top().kind)) !== 'world') await page.keyboard.press('z');
      await page.waitForTimeout(120);
    }
  },
};
