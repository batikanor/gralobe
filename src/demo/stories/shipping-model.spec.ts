import { describe, expect, it } from "vitest";
import { canal, nauticalMile, race, rotterdam, routes, singapore } from "./shipping-model";

describe("The Suez shortcut", () => {
  it("measures both passages from Singapore to Rotterdam in nautical miles", () => {
    const trip = race(16, 4);
    expect(routes.map((r) => Math.round(r.total / nauticalMile))).toEqual([8416, 12050]);
    for (const [i, route] of routes.entries()) {
      const km = trip.distances(trip.duration)[i];
      expect(km).toBeCloseTo(route.total);
      expect(route.at(0)).toEqual(singapore);
      route.at(km).forEach((value, j) => {
        expect(value).toBeCloseTo(rotterdam[j]);
      });
    }
    expect(trip.arrivals[0]).toBeCloseTo(25.92);
    expect(trip.arrivals[1]).toBeCloseTo(31.38);
  });
  it("holds only the Suez ship at the canal, then resumes at the same speed", () => {
    const { distances, stop } = race(16, 4);
    const [suez, cape] = distances(stop);
    const kmPerDay = 16 * 24 * nauticalMile;
    routes[0].at(suez).forEach((value, j) => {
      expect(value).toBeCloseTo(canal[j]);
    });
    expect(distances(stop + 4)[0]).toBeCloseTo(suez);
    expect(distances(stop + 4)[1]).toBeCloseTo(cape + 4 * kmPerDay);
    expect(distances(stop + 5)[0]).toBeCloseTo(suez + kmPerDay);
  });
  it("solves for the tie at every speed and reverses the winner either side", () => {
    for (let speed = 10; speed <= 24; speed++) {
      const { tie } = race(speed, 0);
      expect(tie).toBeLessThan(16);
      for (const delta of [-1, 0, 1]) {
        const {
          arrivals: [suez, cape],
        } = race(speed, tie + delta);
        expect(suez - cape).toBeCloseTo(delta);
      }
    }
  });
});
