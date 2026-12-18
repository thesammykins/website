import snapshot from "./notes.json";

async function loadNotes() {
    try {
        const response = await fetch("https://blog.sammykins.au/feed.json", {
            signal: AbortSignal.timeout(5000),
        });
        const { items } = await response.json();
        if (
            Array.isArray(items) &&
            items.length &&
            items.every(
                (item) =>
                    typeof item.title === "string" &&
                    new URL(item.url).origin === "https://blog.sammykins.au" &&
                    typeof item.author?.name === "string" &&
                    /^\d{4}-\d\d-\d\d/.test(item.date_published),
            )
        ) {
            return items.map((item) => ({
                title: item.title,
                url: item.url,
                author: item.author.name,
                date: item.date_published.slice(0, 10),
            }));
        }
    } catch {
        /* Keep the last saved index when the blog is offline. */
    }
    return snapshot;
}
export const notes = (await loadNotes()).map((note) => ({
    ...note,
    title: note.title.replaceAll("&#x27;", "'").replaceAll("&amp;", "&"),
}));
