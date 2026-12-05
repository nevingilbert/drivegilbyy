import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { beforeAll, describe, it, expect } from "vitest";
import { buildCity } from "./city";
import { loadCityData } from "./city-streets";
import { buildIsland } from "./island";
import { buildJapan } from "./japan";
import { CAFE_KEY, CAFE_KEYS, PLACES, airportKey, countFound, dockKey, foundLine, garageKey, helipadKey, placesOf, stationKey, totalsOf } from "./places";
import { LocalStore } from "./store";
import { buildVegas } from "./vegas";
import { buildWorld, type World } from "./world";

const dir = resolve(__dirname, "../../../../supabase/migrations");
const migrations = readdirSync(dir).filter((f) => f.endsWith(".sql")).sort().map((f) => readFileSync(resolve(dir, f), "utf8"));
const worlds: World[] = [buildWorld(), buildIsland()];
const [valley, island] = worlds;

// The city's ground and streets are fetched on their own (ADR 0022).
beforeAll(async () => {
  await loadCityData();
  worlds.push(buildCity(), buildVegas(), buildJapan());
}, 30000);

describe("places", () => {
  it("are the same on the server and in every world", () => {
    // Rows from before places had a world are the valley's. A later migration may delete a
    // kind of place (the easter eggs, ADR 0027).
    const server: Record<string, { kind: string; world: string }> = {};
    for (const sql of migrations) {
      for (const [, block] of sql.matchAll(/insert into public\.places \([^)]*\) values([\s\S]*?);/g))
        for (const m of block.matchAll(/\('([^']+)',\s*'([^']+)'(?:,\s*'([^']+)')?\)/g)) server[m[1]] = { kind: m[2], world: m[3] ?? "valley" };
      for (const [, kind] of sql.matchAll(/delete from public\.places where kind = '([^']+)';/g))
        for (const key of Object.keys(server)) if (server[key].kind === kind) delete server[key];
    }
    expect(server).toEqual(PLACES);
    expect(worlds.map((w) => w.id)).toEqual(["valley", "island", "city", "vegas", "japan"]);
    for (const world of worlds) {
      // One garage of each style, or a style would stop naming a place.
      const onMap = placesOf(world).map((p) => p.key).sort();
      const listed = Object.keys(PLACES).filter((k) => PLACES[k].world === world.id).sort();
      expect(onMap).toEqual(listed);
      expect(world.sites.length).toBe(totalsOf(world.id).garage);
    }
  });

  it("are counted by kind for one world, once each, ignoring anything that isn't one there", () => {
    const found = [
      garageKey("barn"), garageKey("barn"), garageKey("cabin"), CAFE_KEY, "garage:castle", garageKey("shack"), "egg:bank", airportKey("island"),
      garageKey("pier"), stationKey("city"), CAFE_KEYS.city, dockKey("vegas"), garageKey("pitgarage"), helipadKey("japan"), garageKey("kura"),
    ];
    expect(countFound(found, "valley")).toEqual({ garage: 2, cafe: 1, airport: 0, station: 0, dock: 0, helipad: 0 });
    expect(foundLine(countFound(found, "valley"), "valley")).toBe("2/8 garages · 1/1 café · 0/1 airport · 0/1 station");
    expect(countFound(found, "island")).toEqual({ garage: 1, cafe: 0, airport: 1, station: 0, dock: 0, helipad: 0 });
    // The island has no station, so its line doesn't mention them; the city has no airport, Vegas a dock and a
    // helipad, and Japan only a helipad.
    expect(foundLine(countFound(found, "island"), "island")).toBe("1/3 garages · 0/1 café · 1/1 airport · 0/1 dock");
    expect(countFound(found, "city")).toEqual({ garage: 1, cafe: 1, airport: 0, station: 1, dock: 0, helipad: 0 });
    expect(foundLine(countFound(found, "city"), "city")).toBe("1/3 garages · 1/1 café · 1/1 station");
    expect(countFound(found, "vegas")).toEqual({ garage: 1, cafe: 0, airport: 0, station: 0, dock: 1, helipad: 0 });
    expect(foundLine(countFound(found, "vegas"), "vegas")).toBe("1/3 garages · 0/1 café · 1/1 dock · 0/1 helipad");
    expect(countFound(found, "japan")).toEqual({ garage: 1, cafe: 0, airport: 0, station: 0, dock: 0, helipad: 1 });
    expect(foundLine(countFound(found, "japan"), "japan")).toBe("1/3 garages · 0/1 café · 1/1 helipad");
  });

  it("count nothing for the easter eggs, which are gone (ADR 0027), though some players found them", () => {
    expect(Object.keys(PLACES).some((k) => k.startsWith("egg:"))).toBe(false);
    expect(countFound(["egg:bank", "egg:church", "egg:school", "egg:casino"], "valley")).toEqual(countFound([], "valley"));
  });

  it("stay found in single player too, for as long as the visit lasts", async () => {
    const store = new LocalStore();
    store.discover(garageKey("barn"));
    store.discover(garageKey("barn"));
    store.discover(garageKey("shack"));
    expect(store.get().found).toEqual([garageKey("barn"), garageKey("shack")]);
    expect((await store.leaderboard())[0]).toMatchObject({ world: "valley", found: { garage: 1, cafe: 0, airport: 0, station: 0, dock: 0, helipad: 0 } });
  });
});
