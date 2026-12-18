<script context="module" lang="ts">
    // Module-level image cache shared across all instances of this component
    const imageCache = new Map<string, HTMLImageElement>();
</script>

<script lang="ts">
    import { onMount } from "svelte";
    import { autoplay } from "./autoplay";
    import { sunset } from "./pixelPalette";

    // Core props
    export let src: string;
    export let alt: string = "";
    export let className: string = "";
    export let pixelSize: number = 16;
    export let palette: "Original" | "Sunset" = "Original";

    // Fade animation props
    export let enableRandomFade: boolean = true;
    export let fadeInterval: number = 100;
    export let fadePixelsPerTick: number = 10;
    export let fadeSpeed: number = 0.1;
    export let initialOpacityMin: number = 0.5;
    export let initialOpacityMax: number = 1.0;
    export let fadeOutMin: number = 0;
    export let fadeOutMax: number = 0.3;
    export let fadeInMin: number = 0.7;
    export let fadeInMax: number = 1.0;
    export let autoRestore: boolean = true;

    // Edge blur props
    export let edgeBlurTop: number = 0;
    export let edgeBlurRight: number = 0;
    export let edgeBlurBottom: number = 0;
    export let edgeBlurLeft: number = 0;

    // Hover interaction props
    export let enableHover: boolean = true;
    export let hoverBrightness: number = 1.3;
    export let hoverRadius: number = 2;

    interface PixelData {
        r: number;
        g: number;
        b: number;
        a: number;
    }

    interface PixelState {
        currentOpacity: number;
        targetOpacity: number;
        speed: number;
    }

    // Canvas and image state
    let canvas: HTMLCanvasElement;
    let ctx: CanvasRenderingContext2D | null;
    let img: HTMLImageElement;
    let imageData: ImageData | null = null;
    let pixelGrid: PixelData[][] = [];
    let pixelStates: PixelState[][] = [];
    let hoverState: { row: number; col: number; strength: number }[] = [];
    let animationId: number;
    let fadeIntervalId: number;
    let isHovering = false;
    let reducedMotion = false;
    let visible = true;
    let lastFrame = 0;
    let frameScale = 1;
    let pixelBuffer: ImageData;
    let pixelCanvas: HTMLCanvasElement;
    let pixelContext: CanvasRenderingContext2D;
    let disposed = false;

    function finishLoading(state: "ready" | "error") {
        canvas.dataset.pixelatedState = state;
        canvas.dispatchEvent(new Event("pixelated:ready", { bubbles: true }));
    }

    onMount(() => {
        ctx = canvas.getContext("2d");
        if (!ctx) {
            finishLoading("error");
            return;
        }

        const syncAnimation = () => {
            cancelAnimationFrame(animationId);
            clearInterval(fadeIntervalId);
            lastFrame = 0;
            if (!pixelGrid.length) return;
            if (reducedMotion) {
                hoverState = [];
                for (const row of pixelStates) {
                    for (const state of row) state.currentOpacity = state.targetOpacity = 1;
                }
            }
            if (!document.hidden && visible) {
                animate();
                if (!reducedMotion) startFadeInterval();
            }
        };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            syncAnimation();
        });
        observer.observe(canvas);
        const unsubscribe = autoplay.subscribe((playing) => {
            reducedMotion = !playing;
            syncAnimation();
        });
        document.addEventListener("visibilitychange", syncAnimation);
        const ready = async () => {
            if (disposed) return;
            try {
                await initializeCanvas();
                if (disposed) return;
                syncAnimation();
                finishLoading("ready");
            } catch (error) {
                if (disposed) return;
                finishLoading("error");
                console.error("PixelatedCanvas: Unable to prepare portrait", error);
            }
        };

        const cached = imageCache.get(src);
        if (cached && cached.complete && cached.naturalWidth > 0) {
            img = cached;
            void ready();
        } else {
            img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => {
                if (disposed) return;
                imageCache.set(src, img);
                void ready();
            };
            img.onerror = () => {
                if (!disposed) finishLoading("error");
            };
            img.src = src;
        }

        return () => {
            disposed = true;
            if (animationId) cancelAnimationFrame(animationId);
            if (fadeIntervalId) clearInterval(fadeIntervalId);
            observer.disconnect();
            unsubscribe();
            document.removeEventListener("visibilitychange", syncAnimation);
        };
    });

    function startFadeInterval() {
        if (enableRandomFade) {
            fadeIntervalId = window.setInterval(
                triggerRandomFades,
                fadeInterval,
            );
        }
    }

    async function initializeCanvas() {
        if (!ctx || !img) return;

        // Set canvas size to match image
        canvas.width = img.width;
        canvas.height = img.height;

        // Calculate grid dimensions
        const cols = Math.floor(canvas.width / pixelSize);
        const rows = Math.floor(canvas.height / pixelSize);
        pixelCanvas = document.createElement("canvas");
        pixelCanvas.width = canvas.width;
        pixelCanvas.height = canvas.height;
        pixelContext = pixelCanvas.getContext("2d")!;
        pixelBuffer = pixelContext.createImageData(cols, rows);
        ctx.imageSmoothingEnabled = false;

        // Validate dimensions for pixel-perfect rendering
        const perfectWidth = cols * pixelSize;
        const perfectHeight = rows * pixelSize;

        if (canvas.width !== perfectWidth || canvas.height !== perfectHeight) {
            console.warn(
                `PixelatedCanvas: Image dimensions (${canvas.width}x${canvas.height}) are not perfect multiples of pixelSize (${pixelSize}).\n` +
                    `Expected: ${perfectWidth}x${perfectHeight} (${cols}x${rows} blocks)\n` +
                    `This will cause ${canvas.width - perfectWidth}px horizontal and ${canvas.height - perfectHeight}px vertical clipping.\n` +
                    `For pixel-perfect rendering, use image dimensions that are multiples of ${pixelSize}.`,
            );
        }

        // Sample off-screen: yielding must not flash the unpixelated photograph.
        pixelContext.drawImage(img, 0, 0);
        imageData = pixelContext.getImageData(0, 0, canvas.width, canvas.height);

        // Build pixel grid by sampling average color of each block
        const grid: PixelData[][] = [];
        const states: PixelState[][] = [];
        for (let row = 0; row < rows; row++) {
            if (disposed) return;
            const rowData: PixelData[] = [];
            const rowStates: PixelState[] = [];
            for (let col = 0; col < cols; col++) {
                const avgColor = getAverageColor(
                    col * pixelSize,
                    row * pixelSize,
                    pixelSize,
                    pixelSize,
                );
                if (palette === "Sunset") {
                    const { r, g, b } = avgColor;
                    [avgColor.r, avgColor.g, avgColor.b] = sunset(r * 0.3 + g * 0.6 + b * 0.1);
                }
                // Edge fades are fixed for this image; bake them into its alpha
                // once rather than recalculating four distances per block/frame.
                let edgeOpacity = 1;
                if (edgeBlurTop > 0) edgeOpacity *= Math.min(1, row * pixelSize / edgeBlurTop);
                if (edgeBlurBottom > 0) edgeOpacity *= Math.min(1, (rows - row - 1) * pixelSize / edgeBlurBottom);
                if (edgeBlurLeft > 0) edgeOpacity *= Math.min(1, col * pixelSize / edgeBlurLeft);
                if (edgeBlurRight > 0) edgeOpacity *= Math.min(1, (cols - col - 1) * pixelSize / edgeBlurRight);
                avgColor.a *= edgeOpacity;
                rowData.push(avgColor);

                // Initialize pixel state with random initial opacity
                const initialOpacity =
                    Math.random() * (initialOpacityMax - initialOpacityMin) +
                    initialOpacityMin;
                rowStates.push({
                    currentOpacity: initialOpacity,
                    targetOpacity: initialOpacity,
                    speed: fadeSpeed * (0.5 + Math.random() * 0.5),
                });
            }
            grid.push(rowData);
            states.push(rowStates);
            // Yield between batches so decorative setup does not hold up input.
            if (row % 10 === 9 && row < rows - 1) {
                await new Promise<void>(resolve => window.setTimeout(resolve, 0));
            }
        }
        // Publish only the complete grid; visibility/motion events must not
        // start rendering a partially prepared portrait while setup is yielding.
        pixelCanvas.width = cols;
        pixelCanvas.height = rows;
        pixelGrid = grid;
        pixelStates = states;
    }

    function getAverageColor(
        startX: number,
        startY: number,
        width: number,
        height: number,
    ): PixelData {
        if (!imageData) return { r: 0, g: 0, b: 0, a: 0 };

        // Avoid DOM dimension getters and reactive reads for every source pixel.
        const data = imageData.data;
        const stride = imageData.width;
        const endX = Math.min(startX + width, stride);
        const endY = Math.min(startY + height, imageData.height);
        let r = 0,
            g = 0,
            b = 0,
            a = 0;
        let count = 0;

        for (let y = startY; y < endY; y++) {
            for (let x = startX; x < endX; x++) {
                const index = (y * stride + x) * 4;
                r += data[index];
                g += data[index + 1];
                b += data[index + 2];
                a += data[index + 3];
                count++;
            }
        }

        return {
            r: Math.round(r / count),
            g: Math.round(g / count),
            b: Math.round(b / count),
            a: Math.round(a / count),
        };
    }

    function triggerRandomFades() {
        if (!pixelStates.length) return;

        const rows = pixelStates.length;
        const cols = pixelStates[0].length;

        // Pick random pixels and assign them new target opacities
        for (let i = 0; i < fadePixelsPerTick; i++) {
            const row = Math.floor(Math.random() * rows);
            const col = Math.floor(Math.random() * cols);

            const fadeOut = Math.random() > 0.5;
            const newTarget = fadeOut
                ? Math.random() * (fadeOutMax - fadeOutMin) + fadeOutMin
                : Math.random() * (fadeInMax - fadeInMin) + fadeInMin;

            pixelStates[row][col].targetOpacity = newTarget;
            // Randomize speed for this new transition
            pixelStates[row][col].speed =
                fadeSpeed * (0.5 + Math.random() * 0.5);
        }
    }

    function handleMouseMove(e: MouseEvent) {
        if (!canvas || !pixelGrid.length || !enableHover || reducedMotion) return;

        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        const col = Math.floor(x / pixelSize);
        const row = Math.floor(y / pixelSize);

        // Update hover state
        hoverState = [];
        for (let dy = -hoverRadius; dy <= hoverRadius; dy++) {
            for (let dx = -hoverRadius; dx <= hoverRadius; dx++) {
                const newRow = row + dy;
                const newCol = col + dx;

                if (
                    newRow >= 0 &&
                    newRow < pixelGrid.length &&
                    newCol >= 0 &&
                    newCol < pixelGrid[0].length
                ) {
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance <= hoverRadius) {
                        const strength = 1 - distance / hoverRadius;
                        hoverState.push({ row: newRow, col: newCol, strength });
                    }
                }
            }
        }
    }

    function handleMouseEnter() {
        isHovering = true;
    }

    function handleMouseLeave() {
        isHovering = false;
        hoverState = [];
    }

    function animate(timestamp = performance.now()) {
        if (!ctx || !pixelGrid.length) return;

        // Slow opacity changes need at most 30 updates/sec, not every display refresh.
        if (!reducedMotion && lastFrame && timestamp - lastFrame < 1000 / 30) {
            animationId = requestAnimationFrame(animate);
            return;
        }
        // Preserve the original 60 Hz fade rate on high-refresh and slower displays.
        frameScale = lastFrame ? Math.min((timestamp - lastFrame) / (1000 / 60), 3) : 1;
        lastFrame = timestamp;

        const rows = pixelGrid.length;
        const cols = pixelGrid[0]?.length || 0;

        // Create hover map for quick lookup
        const hoverMap = new Map<string, number>();
        for (const hover of hoverState) {
            hoverMap.set(`${hover.row},${hover.col}`, hover.strength);
        }

        // Draw each pixel block
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const pixel = pixelGrid[row][col];
                const state = pixelStates[row][col];

                // Interpolate current opacity toward target
                const diff = state.targetOpacity - state.currentOpacity;
                state.currentOpacity += diff * (1 - Math.pow(1 - state.speed, frameScale));

                // Snap to target when very close
                if (Math.abs(diff) < 0.001) {
                    state.currentOpacity = state.targetOpacity;

                    // If not hovering and autoRestore is on, set target back to full opacity
                    if (
                        !isHovering &&
                        autoRestore &&
                        state.targetOpacity < 0.99
                    ) {
                        state.targetOpacity = 1.0;
                    }
                }

                // Check if this pixel is being hovered
                const hoverStrength = hoverMap.size ? hoverMap.get(`${row},${col}`) || 0 : 0;

                let r = pixel.r;
                let g = pixel.g;
                let b = pixel.b;
                const a = pixel.a;

                // Apply hover brightness effect
                if (hoverStrength > 0 && enableHover) {
                    const factor = 1 + (hoverBrightness - 1) * hoverStrength;
                    r = Math.min(255, Math.round(r * factor));
                    g = Math.min(255, Math.round(g * factor));
                    b = Math.min(255, Math.round(b * factor));
                }

                const offset = (row * cols + col) * 4;
                pixelBuffer.data[offset] = r;
                pixelBuffer.data[offset + 1] = g;
                pixelBuffer.data[offset + 2] = b;
                pixelBuffer.data[offset + 3] = a * state.currentOpacity;
            }
        }

        // Upload one low-resolution bitmap instead of issuing a draw call per block.
        // Nearest-neighbour scaling preserves the existing pixel grid and edge fade.
        pixelContext.putImageData(pixelBuffer, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(pixelCanvas, 0, 0, cols * pixelSize, rows * pixelSize);
        if (!reducedMotion) animationId = requestAnimationFrame(animate);
    }
</script>

<!-- Discover the decorative image in HTML without competing with fonts and text. -->
<link rel="preload" as="image" href={src} fetchpriority="low" crossorigin="anonymous" />
<canvas
    bind:this={canvas}
    class={className}
    data-pixelated-state="loading"
    on:mousemove={handleMouseMove}
    on:mouseenter={handleMouseEnter}
    on:mouseleave={handleMouseLeave}
    aria-label={alt}
></canvas>

<style>
    canvas {
        display: block;
        max-width: 100%;
        height: auto;
        image-rendering: pixelated;
        image-rendering: -moz-crisp-edges;
        image-rendering: crisp-edges;
    }
</style>
