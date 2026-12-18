// World Atlas 2.0.2 / Natural Earth. See /licenses/world-atlas.txt.
import mapUrl from "../data/countries-110m.json?url";

type Point = [number, number];
type Topology = { arcs: Point[][]; transform: { scale: Point; translate: Point } };

// For outlines, each shared border only needs drawing once.
export async function borders() {
    const response = await fetch(mapUrl);
    if (!response.ok) throw new Error("Map data unavailable");
    const {
        arcs,
        transform: { scale, translate },
    }: Topology = await response.json();
    return arcs.map((arc) => {
        let x = 0,
            y = 0;
        return arc.map(([dx, dy]): Point => [
            (x += dx) * scale[0] + translate[0],
            (y += dy) * scale[1] + translate[1],
        ]);
    });
}
