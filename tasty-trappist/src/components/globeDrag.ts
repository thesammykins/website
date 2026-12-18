export function globeDrag(
    canvas: HTMLCanvasElement,
    position: () => [number, number],
    rotate: (longitude: number, latitude: number) => void,
) {
    let moved = false;
    canvas.onpointerdown = (start) => {
        if (!start.isPrimary || start.button !== 0) return;
        moved = false;
        canvas.setPointerCapture(start.pointerId);
        const [lon, lat] = position();
        const scale = 180 / canvas.clientWidth;
        canvas.onpointermove = (event) => {
            if (event.pointerId !== start.pointerId) return;
            const dx = event.clientX - start.clientX;
            const dy = event.clientY - start.clientY;
            if (!moved && Math.hypot(dx, dy) < 4) return;
            moved = true;
            rotate(
                ((((lon - dx * scale + 180) % 360) + 360) % 360) - 180,
                Math.max(-90, Math.min(90, lat + dy * scale)),
            );
        };
    };
    canvas.onlostpointercapture = () => {
        canvas.onpointermove = null;
    };
    canvas.onclick = (event) => {
        if (moved && event.detail) event.stopPropagation();
    };
}
