// Builds jigsaw-piece outlines for the Pastimery art, so every piece shares the
// icon's rounded knob and the pieces of a board always interlock.
// An edge is 0 (flat), 1 (knob out) or -1 (socket in), listed top, right, bottom, left.
export type Edges = [number, number, number, number];

// One edge from u = 0 to 1, with v pointing outward; scaled by the piece size.
const knob = [
    [0.36, 0], "C", [0.42, 0], [0.44, 0.06], [0.4, 0.12],
    "C", [0.34, 0.22], [0.4, 0.3], [0.5, 0.3],
    "C", [0.6, 0.3], [0.66, 0.22], [0.6, 0.12],
    "C", [0.56, 0.06], [0.58, 0], [0.64, 0],
] as const;

export function piecePath(size: number, edges: Edges, x = 0, y = 0): string {
    const corners = [[x, y], [x + size, y], [x + size, y + size], [x, y + size]];
    const round = (n: number) => Math.round(n * 10) / 10;
    let d = `M${corners[0].join(",")}`;
    edges.forEach((type, i) => {
        const [x0, y0] = corners[i];
        const [x1, y1] = corners[(i + 1) % 4];
        const [dx, dy] = [(x1 - x0) / size, (y1 - y0) / size];
        // Clockwise in screen space, so the outward normal is (dy, -dx).
        const at = ([u, v]: readonly number[]) =>
            `${round(x0 + dx * u * size + dy * v * size * type)},${round(y0 + dy * u * size - dx * v * size * type)}`;
        if (type !== 0) {
            for (const step of knob) d += typeof step === "string" ? ` ${step}` : ` ${step === knob[0] ? "L" : ""}${at(step)}`;
        }
        d += ` L${x1},${y1}`;
    });
    return `${d} Z`;
}

// A 2×2 board: top-left, top-right, bottom-left, bottom-right.
export const board: Edges[] = [
    [0, 1, -1, 0],
    [0, 0, 1, -1],
    [1, -1, 0, 0],
    [-1, 0, 0, 1],
];
