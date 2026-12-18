export function sunset(luma: number) {
    const t = Math.round(luma / 36) / 6;
    return [Math.min(255, 390 * t), Math.min(255, 200 * t * t), 80 + 70 * t];
}
