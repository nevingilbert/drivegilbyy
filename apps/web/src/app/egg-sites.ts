import type { Mission } from "./missions";
import { makeRandom } from "./noise";
import { CAFE, ROW, START, WORLD, gridX, gridZ, type Terrain } from "./terrain";

/**
 * Where the four easter-egg buildings stood: a bank, a church, a schoolhouse and a casino,
 * each with a card that linked to one of the owner's other projects (ADR 0012). They are
 * gone (ADR 0027), and nothing stands at these spots now. The airstrip and the courses
 * added since were laid out round them, though, so the spots are still chosen exactly as
 * they were, to keep all of that where players have found it.
 *
 * Pure data, no three.js.
 */
export type EggSite = { x: number; z: number };

/**
 * The four spots, in the order they were picked (the school's, the casino's, the bank's,
 * the church's): dry, fairly level ground well away from the camp, the garages, the
 * railway, the rivers, the first courses and each other. Deterministic, with its own
 * random stream. Don't change it: the airstrip and the later courses would move.
 */
export function eggSites(t: Terrain, missions: Mission[], seed: number): EggSite[] {
  const { heights, zone, trackDist, riverDist, roadDist, campDist, water, snow, ice } = t;
  const rand = makeRandom(seed + 91);
  const taken: { x: number; z: number }[] = [...t.sites, CAFE, ...missions.flatMap((m) => [m.start, ...m.gates])];
  const candidates: EggSite[] = [];
  for (let j = 4; j < ROW - 4; j += 3) {
    for (let i = 4; i < ROW - 4; i += 3) {
      const k = j * ROW + i;
      const x = gridX(i);
      const z = gridZ(j);
      if (Math.hypot(x, z) > WORLD.wallStart - 80 || zone[k] !== 1 || snow[k] > 0.2 || ice[k] > 0) continue;
      if (trackDist[k] < 70 || riverDist[k] < 80 || roadDist[k] < 40 || campDist[k] < 200) continue;
      let lo = Infinity;
      let hi = -Infinity;
      let wet = false;
      for (let dj = -3; dj <= 3; dj++) {
        for (let di = -3; di <= 3; di++) {
          const kk = (j + dj) * ROW + i + di;
          lo = Math.min(lo, heights[kk]);
          hi = Math.max(hi, heights[kk]);
          wet ||= heights[kk] < water[kk] + 1;
        }
      }
      if (wet || hi - lo > 5) continue;
      if (taken.some((p) => Math.hypot(p.x - x, p.z - z) < 260)) continue;
      candidates.push({ x, z });
    }
  }
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  const fromStart = (c: { x: number; z: number }) => Math.hypot(c.x - START.x, c.z - START.z);
  // How far from the start each was to be: the school, the casino, the bank, the church.
  const plan: ((d: number) => boolean)[] = [(d) => d > 400 && d < 900, (d) => d > 1500, (d) => d > 700, (d) => d > 700];
  const picked: EggSite[] = [];
  for (const accept of plan) {
    const apart = (c: { x: number; z: number }) => picked.every((p) => Math.hypot(p.x - c.x, p.z - c.z) > 700);
    const c = candidates.find((c) => accept(fromStart(c)) && apart(c)) ?? candidates.find(apart);
    if (c) picked.push({ x: c.x, z: c.z });
  }
  return picked;
}
