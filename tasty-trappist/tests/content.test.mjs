import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { employment } from "../src/data/employment.ts";
import { projectDefs } from "../src/data/projects.ts";

const output = new URL("../../docs/", import.meta.url);
const page = async (path) => readFile(new URL(path, output), "utf8");
const profile = JSON.parse(await page("profile.json"));
const home = await page("index.html");
const work = await page("work/index.html");
const entries = (html) => [...html.matchAll(/<details\b[^>]*\bid="([^"]+)"[^>]*>.*?<\/details>/gs)];

test("Home, Work, résumé and profile agree on employment and availability", async () => {
    const { currentRole, availableForDeployment } = employment;
    const resume = await page("resume/index.html");
    const ticker = `${currentRole.title} AT ${currentRole.company.toUpperCase()}`;
    for (const path of ["index.html", "work/index.html", "about/index.html", "projects/index.html", "contact/index.html", "lab/index.html", "notes/index.html"]) {
        const html = await page(path);
        assert.equal(html.includes("AVAILABLE FOR OPPORTUNITIES"), availableForDeployment, `${path} availability`);
        assert.equal(html.includes(ticker), !availableForDeployment, `${path} employment`);
        if (!availableForDeployment) assert.doesNotMatch(html, /AVAILABLE FOR DEPLOYMENT|After wrapping up at/);
    }
    assert.equal(home.includes("Open to new opportunities."), availableForDeployment);
    if (availableForDeployment) {
        assert.ok(!profile.employers.some(({ roles }) => roles.some(({ period }) => period.endsWith("Present"))));
    } else {
        const { company, title, period, description } = currentRole;
        assert.equal(profile.employers[0].company, company);
        for (const html of [entries(home)[0][0], entries(work)[0][0], resume]) {
            for (const value of [company, title, period]) assert.ok(html.includes(value), `missing ${value}`);
        }
        assert.ok(entries(work)[0][0].includes(description));
    }
    assert.doesNotMatch(resume, /<ul\b[^>]*>\s*<\/ul>/);
    assert.ok(work.includes("Jun 2025 – May 2026"), "past Ferocia history remains");
    assert.ok(work.includes('id="capabilities"'));
    assert.ok((await page("experience/index.html")).includes('href="/work/"'));
    assert.ok((await page("skills/index.html")).includes('href="/work/#capabilities"'));
});

test("each employer has a logo and each project links to its story and product", async () => {
    const timeline = entries(work);
    assert.deepEqual(timeline.map(([, id]) => id), profile.employers.map(({ id }) => id));
    for (const [html, id] of timeline) assert.match(html, /<img\b[^>]*src="\//, `${id} logo`);

    const projects = await page("projects/index.html");
    const pages = [home, work, projects, await page("about/index.html")];
    assert.deepEqual(profile.projects.map(({ name }) => name), projectDefs.map(({ name }) => name));
    for (const { slug, url, name } of projectDefs) {
        const story = await page(`projects/${slug}/index.html`);
        assert.ok(projects.includes(`href="/projects/${slug}/"`), `${name} story`);
        for (const html of [projects, story]) assert.ok(html.includes(`href="${url}"`), `${name} product link`);
        pages.push(story);
    }
    assert.ok(!projects.includes("jamf_terraform_baselines"), "owner-rejected project stays excluded");
    for (const html of pages) {
        for (const [, src] of html.matchAll(/<img\b[^>]*src="([^"]+)"/g)) {
            assert.ok(src.startsWith("/"), `image is locally served: ${src}`);
            assert.ok((await readFile(new URL(src.slice(1), output))).length > 0, `asset exists: ${src}`);
        }
    }
});
