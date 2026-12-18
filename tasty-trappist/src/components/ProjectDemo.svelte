<script lang="ts">
    import type { Project } from "../data/projects";
    let { slug }: { slug: Project["slug"] } = $props();

    const symbols = ["✿", "☀", "♥", "★"];
    let deck = $state([2, 0, 3, 1, 3, 2, 1, 0]);
    let opened = $state<number[]>([]);
    let matched = $state<number[]>([]);
    let turns = $state(0);
    function flip(index: number) {
        if (opened.length === 2) opened = [];
        if (opened.includes(index)) return;
        opened.push(index);
        if (opened.length !== 2) return;
        turns++;
        if (deck[opened[0]] === deck[index]) {
            matched.push(...opened);
            opened = [];
        }
    }
    function shuffle() {
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        opened = [];
        matched = [];
        turns = 0;
    }

    const tabs = ["Tram map", "Svelte docs", "Pasta", "Hotel", "Astro docs", "Pesto"];
    const groups = [
        { title: "Trip", items: [tabs[0], tabs[3]] },
        { title: "Dev", items: [tabs[1], tabs[4]] },
        { title: "Dinner", items: [tabs[2], tabs[5]] },
    ];
    let tidy = $state(false);

    const trips = [
        { to: "Box Hill", depart: "08:10", arrive: "08:41", line: "Lilydale" },
        { to: "Southern Cross", depart: "17:30", arrive: "17:34", line: "Werribee" },
        { to: "Richmond", depart: "12:45", arrive: "12:49", line: "Frankston" },
    ];
    let trip = $state(trips[0]);
    let json = $state(false);

    let power = $state(true);
    let volume = $state(24);
    let input = $state("Mac");

    const flow = [
        ["Plex report", "Episode 04 missing", "List services"],
        ["list_services", "Sonarr · Radarr · SABnzbd", "Check Sonarr"],
        ["Sonarr", "Episode 04 queued", "Inspect SABnzbd"],
        ["SABnzbd", "Download paused", "Start again"],
    ];
    let step = $state(0);

    let profile = $state("Personal");
    let applied = $state(false);
    let restored = $state(false);
</script>

<div class="demo" class:terminal={slug === "ptv-cli"}>
    {#if slug === "pastimery"}
        <div class="row"><span>Memory pairs / Mini game</span><span>{matched.length / 2} of 4</span></div>
        <div class="board">
            {#each deck as symbol, i}
                {@const revealed = opened.includes(i) || matched.includes(i)}
                <button
                    class="tile"
                    disabled={matched.includes(i)}
                    onclick={() => flip(i)}
                    aria-label={`Tile ${i + 1}: ${revealed ? ["flower", "sun", "heart", "star"][symbol] : "hidden"}`}
                >
                    {#if revealed}{symbols[symbol]}{:else}<img src="/pastimery/icon.svg" alt="" />{/if}
                </button>
            {/each}
        </div>
        <div class="row">
            <span aria-live="polite">
                {matched.length === 8
                    ? `Solved in ${turns} turns!`
                    : opened.length === 2
                      ? "Try another pair"
                      : opened.length
                        ? "Find its match"
                        : "Tap two tiles"}
            </span>
            <button onclick={shuffle}>{matched.length === 8 ? "Play again" : "Shuffle"}</button>
        </div>
    {:else if slug === "tidy-tabs"}
        <div class="row"><span>Sample window / 6 tabs</span><img src="/logos/tidy-tabs.png" alt="" /></div>
        <div class="tabs" aria-live="polite">
            {#each tidy ? groups : [{ title: "Loose tabs", items: tabs }] as group}
                <div class="cluster">
                    <span>{group.title}</span>
                    {#each group.items as title}<b>{title}</b>{/each}
                </div>
            {/each}
        </div>
        <div class="row">
            <button class="primary" onclick={() => (tidy = !tidy)}>
                {tidy ? "Undo last tidy" : "Tidy tabs"}
            </button><span>{tidy ? "3 groups" : "No groups"}</span>
        </div>
    {:else if slug === "ptv-cli"}
        <span>Sample journeys / Not live</span>
        <div class="buttons">
            {#each trips as option}
                <button aria-pressed={trip.to === option.to} onclick={() => (trip = option)}>
                    {option.to}
                </button>
            {/each}
        </div>
        <div class="command">
            $ ptv plan "Flinders Street" "{trip.to}" --depart {trip.depart}{json ? " --json" : ""}
        </div>
        <div aria-live="polite">
            {#if json}
                <div class="code">
                    {JSON.stringify({ legs: [{ from: "Flinders Street", ...trip }] }, null, 2)}
                </div>
            {:else}
                <div class="stop">{trip.depart}　Flinders Street</div>
                <div class="line">│　{trip.line} line</div>
                <div class="stop">{trip.arrive}　{trip.to}</div>
            {/if}
        </div>
        <button aria-pressed={json} onclick={() => (json = !json)}>--json {json ? "on" : "off"}</button>
    {:else if slug === "lgtv-menu-bar"}
        <div class="row">
            <img src="/logos/lgtv-menu-bar.webp" alt="" /><span>Menu bar / Demo</span><button
                onclick={() => (power = !power)}
            >
                {power ? "Power off" : "Power on"}
            </button>
        </div>
        <div class="screen" class:off={!power} aria-live="polite">{power ? input : "Standby"}</div>
        <div class="buttons">
            {#each ["Mac", "HDMI 2", "HDMI 3"] as source}
                <button disabled={!power} aria-pressed={source === input} onclick={() => (input = source)}>
                    {source}
                </button>
            {/each}
        </div>
        <label class="row">
            Volume <input type="range" min="0" max="100" disabled={!power} bind:value={volume} />{volume}%
        </label>
    {:else if slug === "flixbridge"}
        <div class="row"><span>Sample issue / Read only</span><span>0{step + 1} / 04</span></div>
        <div class="track" aria-hidden="true">
            {#each flow as _, i}<i class:active={i <= step}></i>{/each}
        </div>
        <div aria-live="polite">
            <span>{flow[step][0]}</span>
            <div class="result">{flow[step][1]}</div>
        </div>
        <div class="buttons">
            <button class="primary" onclick={() => (step = (step + 1) % flow.length)}>
                {flow[step][2]} →
            </button>
            {#if step > 0}<button onclick={() => step--}>Back</button>{/if}
        </div>
    {:else}
        <span>Setup simulation / Choose profile</span>
        <div class="buttons">
            {#each ["Personal", "Work", "Minimal", "CI"] as item}
                <button
                    disabled={applied}
                    aria-pressed={item === profile}
                    onclick={() => {
                        profile = item;
                        restored = false;
                    }}
                >
                    {item}
                </button>
            {/each}
        </div>
        <div aria-live="polite">
            <div class="result">
                {applied ? profile + " applied" : restored ? "Original restored" : profile + " setup"}
            </div>
            {applied
                ? "✓ Local snapshot verified"
                : restored
                  ? `✓ ${profile} state retained`
                  : "Snapshot → Apply → Verify"}
        </div>
        <button
            class="primary"
            onclick={() => {
                restored = applied;
                applied = !applied;
            }}
        >
            {applied ? "Roll back" : "Simulate setup"}
        </button>
    {/if}
</div>

<style>
    .demo {
        --ink: var(--text-primary);
        --paper: var(--bg-elevated);
        background: var(--paper);
        color: var(--ink);
        padding: clamp(var(--space-2), 3vw, var(--space-6));
        display: grid;
        grid-template-columns: 100%;
        gap: var(--space-3);
        align-content: center;
        min-height: 21rem;
        font: var(--text-sm)/1.5 var(--font-mono);
        overflow-wrap: anywhere;
    }
    .terminal {
        --ink: var(--text-inverted);
        --paper: var(--text-primary);
    }
    .row,
    .buttons,
    .track,
    .cluster {
        display: flex;
        align-items: center;
        gap: var(--space-1);
        flex-wrap: wrap;
    }
    .row {
        justify-content: space-between;
    }
    .row img {
        width: var(--space-6);
        height: var(--space-6);
        object-fit: contain;
    }
    span {
        text-transform: uppercase;
        font-size: var(--text-xs);
        letter-spacing: var(--tracking-wide);
    }
    button {
        background: color-mix(in srgb, var(--ink) 10%, var(--paper));
        color: inherit;
        font: inherit;
        border: none;
        cursor: pointer;
        padding: var(--space-1) var(--space-2);
        min-height: 2.75rem;
        justify-self: start;
    }
    button[aria-pressed="true"],
    button.primary,
    button:hover:not(:disabled) {
        background: var(--accent-orange);
        color: var(--text-inverted);
    }
    button:focus-visible,
    input:focus-visible {
        outline: var(--border-thick) solid currentColor;
        outline-offset: var(--border-medium);
    }
    button:disabled {
        opacity: 0.55;
        cursor: default;
    }
    .board {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--space-1);
        width: min(100%, 26rem);
        margin: auto;
    }
    button.tile {
        padding: 0;
        width: 100%;
        aspect-ratio: 1;
        display: grid;
        place-items: center;
        font: clamp(1.75rem, 5vw, 3rem)/1 var(--font-primary);
        overflow: hidden;
        border-radius: var(--radius-lg);
    }
    .tile img {
        display: block;
        width: 100%;
    }
    .tile:hover img {
        opacity: 0.8;
    }
    .tile:disabled {
        opacity: 1;
        color: var(--accent-green);
        background: var(--bg-secondary);
    }
    .tabs {
        display: grid;
        gap: var(--space-1);
        min-height: 9rem;
        align-content: center;
    }
    .cluster span {
        flex-basis: 4rem;
    }
    .cluster b {
        background: var(--bg-secondary);
        padding: var(--space-1);
        font: 550 var(--text-base) var(--font-primary);
    }
    .cluster:nth-child(2) b {
        background: color-mix(in srgb, var(--accent-orange) 20%, var(--paper));
    }
    .cluster:nth-child(3) b {
        background: color-mix(in srgb, var(--accent-blue) 18%, var(--paper));
    }
    .command,
    .line {
        opacity: 0.8;
    }
    .code {
        white-space: pre-wrap;
    }
    .stop {
        font-size: clamp(var(--text-base), 1.6vw, var(--text-xl));
    }
    .screen,
    .result {
        font: 700 clamp(2rem, 4vw, 3.5rem)/1.05 var(--font-primary);
        margin-block: var(--space-1);
    }
    .screen {
        display: grid;
        place-items: center;
        height: 9rem;
        color: var(--text-inverted);
        background: linear-gradient(
            135deg,
            var(--accent-blue),
            var(--text-primary) 50%,
            var(--accent-orange)
        );
    }
    .screen.off {
        background: var(--text-primary);
        font: inherit;
    }
    input {
        min-width: 0;
        flex: 1;
        accent-color: var(--accent-orange);
        height: var(--space-4);
    }
    i {
        flex: 1;
        height: var(--space-1);
        background: var(--bg-primary);
    }
    i.active {
        background: var(--accent-orange);
    }
</style>
