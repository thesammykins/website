export const projectDefs = [
    {
        slug: "rosterease",
        name: "RosterEase",
        medium: "iPhone & iPad / Scheduling",
        url: "https://rosterease.app/",
        action: "Visit RosterEase ↗",
        description:
            "Photograph a roster, check the shifts and see when to leave. For days on the road, switch to client visits and see who’s next.",
        why: "A roster says you start at seven. The question at breakfast is whether you need to leave now. For someone visiting clients, that question comes up all day.",
        how: "Smart Import reads a photo, PDF or pasted text. You check the dates and overnight shifts before saving. In Visits, you can allow travel time between stops and keep checklists and notes with each client.",
        lesson: "Swapping one shift shouldn’t rewrite the next six weeks. RosterEase treats a change to one day separately from a change to the rotation.",
        screens: [
            {
                label: "Shifts",
                images: [
                    { file: "iphone-calendar-month", alt: "October calendar with repeating shifts" },
                    { file: "iphone-shift-today", alt: "Leave at 6:35 am for a 7 am start" },
                ],
            },
            {
                label: "Visits",
                images: [
                    { file: "iphone-field-next", alt: "Today’s first client visit at 9:15 am" },
                    {
                        file: "iphone-field-note-fields",
                        alt: "A visit note with a partly completed checklist",
                    },
                ],
            },
        ],
    },
    {
        slug: "pastimery",
        name: "Pastimery",
        medium: "iPad / Puzzles",
        url: "/pastimery/",
        action: "Visit Pastimery →",
        description:
            "I made six quiet puzzle games for my nana. Big controls, no ads, and no need to remember another password.",
        why: "I wanted Nana to be able to pick up her iPad and get straight to a puzzle. If she put it down halfway through, the pieces should still be there when she came back.",
        how: "Progress lives on the iPad. Jigsaws, sliding puzzles, word searches, Match, Patience and Memory Pairs all work offline. There’s a free collection to keep, with more puzzles through Puzzle Pass.",
        lesson: "The difficult bit should be remembering where the matching picture is, not working out where to tap.",
    },
    {
        slug: "shelfskip",
        name: "Shelfskip",
        medium: "Android / TV / XR",
        url: "https://github.com/thesammykins/shelfskip",
        description:
            "A Plex player for the TV, the phone in your pocket and a cinema you can step into on Quest.",
        why: "You’ve got half an hour before you leave. Which of the things you started watching can you actually finish?",
        how: "Continue Watching filters by time remaining. An episode with 18 minutes left makes the cut at 30 minutes. A film with 31 minutes left disappears until you lift the limit.",
        lesson: "The library stays the same, but the controls change. A remote moves focus on TV. Opening a foldable makes room for the rest of the list beside the selected title. The experimental Quest app puts the screen in a virtual room.",
        screens: [
            {
                label: "TV",
                images: [{ file: "tv", alt: "Shelfskip on Google TV with Inside Orion selected" }],
            },
            {
                label: "Foldable",
                images: [{ file: "fold", alt: "Shelfskip’s expanded library on a foldable phone" }],
            },
            {
                label: "Quest",
                images: [
                    { file: "quest-cinema", alt: "A virtual cinema with an image of a nebula on the screen" },
                ],
            },
        ],
    },
    {
        slug: "tidy-tabs",
        name: "Tidy Tabs",
        medium: "Swift / Browser extension",
        url: "https://github.com/thesammykins/tidy-tabs",
        description:
            "Sort a window full of tabs by what you’re doing, even when half of them are from the same site.",
        why: "A map, a timetable and a hotel booking belong together when you’re planning a trip. Sorting by website splits them up.",
        how: "The Aside and Chrome extension passes tab titles and URLs to Apple’s on-device model on the Mac. It names groups for loose tabs and skips pinned ones. Undo restores the previous layout.",
        lesson: "A new tab gets one chance to join a group. If you drag it out, it stays out. That small rule means you get the last word.",
    },
    {
        slug: "ptv-cli",
        name: "PTV CLI",
        medium: "Go / Terminal",
        url: "https://github.com/thesammykins/ptv_cli",
        description:
            "Plan a trip across Victoria, check the next departure or look up disruptions without leaving the terminal.",
        why: "“When do I need to leave?” is a different question from “When’s the next train?” A useful trip planner needs to work backwards from a deadline too.",
        how: "The planner uses a local copy of Victoria’s GTFS timetables for trains, trams, buses and walking transfers. The PTV Timetable API supplies live departures and disruption notices.",
        lesson: "A person needs a departure time at a glance. A script needs the individual legs and disruptions. The same command serves both with a --json switch.",
    },
    {
        slug: "lgtv-menu-bar",
        name: "LGTV Menu Bar",
        medium: "Swift / macOS",
        url: "https://github.com/thesammykins/LGTVMenuBar",
        description:
            "Use an LG webOS TV as a Mac display. Change inputs and volume from the menu bar, and let the TV sleep with the Mac.",
        why: "When the TV is my monitor, I want the keyboard volume keys to work. When someone else is watching TV, closing my laptop shouldn’t switch it off.",
        how: "The native menu bar app talks to webOS over the network. Power automation checks the current input and leaves other inputs and streaming apps alone.",
        lesson: "Reconnecting and waking up are separate actions. A network drop shouldn’t turn the TV on in the middle of the night.",
    },
    {
        slug: "flixbridge",
        name: "FlixBridge",
        medium: "TypeScript / MCP",
        url: "https://github.com/thesammykins/FlixBridge",
        description:
            "Inspect a media queue from an MCP client and trace a problem to the service that can explain it.",
        why: "A missing episode can send you from a Plex report to Sonarr and then to a download queue. Each service only has part of the story.",
        how: "A local Model Context Protocol server exposes tools for Sonarr, Radarr and SABnzbd. The client lists configured services first, then calls tools against a named instance. Plex issue triage is optional.",
        lesson: "Finding a fault and fixing it need different permissions. Diagnostics are read-only by default, so asking what happened doesn’t change the queue.",
    },
    {
        slug: "new-mac",
        name: "new-mac",
        medium: "Python / macOS",
        url: "https://github.com/thesammykins/new-mac",
        description: "One guided setup for my Macs, from a fresh install to a routine update or rollback.",
        why: "A new work Mac and a personal one need different tools. I wanted to keep those differences in a profile instead of remembering which steps to skip.",
        how: "A Python menu guides setup, verification and repair. Personal, work, minimal and CI profiles cover different machines. The tool manages packages, dotfiles and agent tools, with verified local snapshots.",
        lesson: "Rollback is a change too. Keeping the state it replaces makes it possible to undo a restore.",
    },
] as const;

export type Project = (typeof projectDefs)[number];
