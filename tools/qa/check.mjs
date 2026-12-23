import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createServer } from "node:http";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const playwright = process.env.CSE122_PLAYWRIGHT_PATH
    ? await import(pathToFileURL(process.env.CSE122_PLAYWRIGHT_PATH).href)
    : await import("playwright-core");
const browserPath = process.env.CSE122_CHROME_PATH;
assert.ok(browserPath, "Đặt CSE122_CHROME_PATH thành đường dẫn thực thi Chrome hoặc Edge.");

const types = {
    ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
    ".gif": "image/gif", ".jpg": "image/jpeg", ".png": "image/png"
};
const server = createServer(async (request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const file = path.resolve(root, "." + pathname);
    if (!file.startsWith(root + path.sep)) return response.writeHead(404).end();
    try {
        const bytes = await fs.readFile(file);
        response.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" });
        response.end(bytes);
    } catch {
        response.writeHead(404).end();
    }
});

async function check(page, spec) {
    const locator = spec.selector ? page.locator(spec.selector) : null;
    if (spec.click) await page.locator(spec.click).click();
    if (spec.press) await page.locator(spec.press[0]).press(spec.press[1]);

    if (spec.type === "count") assert.equal(await locator.count(), spec.expected);
    if (spec.type === "attribute") assert.equal(await locator.getAttribute(spec.name), spec.expected);
    if (spec.type === "text") assert.equal((await locator.innerText()).trim(), spec.expected);
    if (spec.type === "contains") assert.ok((await locator.innerText()).includes(spec.expected));
    if (spec.type === "visible") assert.equal(await locator.isVisible(), spec.expected);
    if (spec.type === "css") {
        const getValue = () => locator.evaluate((element, property) => getComputedStyle(element).getPropertyValue(property), spec.name);
        const deadline = Date.now() + 900;
        let value = await getValue();
        while (value !== spec.expected && Date.now() < deadline) {
            await new Promise(resolve => setTimeout(resolve, 35));
            value = await getValue();
        }
        assert.equal(value, spec.expected);
    }
    if (spec.type === "columns") {
        const x = await locator.evaluateAll(items => items.map(item => Math.round(item.getBoundingClientRect().left)));
        assert.equal(new Set(x).size, spec.expected);
    }
    if (spec.type === "no-overflow") {
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));
    }
    if (spec.type === "anchors") {
        const broken = await page.locator('a[href^="#"]:not([href="#"])').evaluateAll(links =>
            links.filter(link => !document.getElementById(decodeURIComponent(link.hash.slice(1)))).map(link => link.hash));
        assert.deepEqual(broken, []);
    }
    if (spec.type === "image-description") {
        const missing = await page.locator("img").evaluateAll(images => images.filter(image =>
            !image.alt.trim() || !image.hasAttribute("width") || !image.hasAttribute("height")).map(image => image.src));
        assert.deepEqual(missing, []);
    }
    if (spec.type === "image-resources") {
        const broken = await page.locator("img").evaluateAll(images => images.filter(image => !image.complete || !image.naturalWidth).map(image => image.src));
        assert.deepEqual(broken, []);
    }
    if (spec.type === "unique-ids") {
        const ids = await page.locator("[id]").evaluateAll(elements => elements.map(element => element.id));
        assert.equal(ids.length, new Set(ids).size);
    }
    if (spec.type === "stylesheet") {
        const sheets = await page.locator('link[rel="stylesheet"][href="css/style.css"]').count();
        assert.equal(sheets, 1);
        assert.ok(await page.evaluate(() => [...document.styleSheets].some(sheet => sheet.href?.endsWith("/css/style.css"))));
    }
    const supported = ["count", "attribute", "text", "contains", "visible", "css", "columns", "no-overflow", "anchors", "image-description", "image-resources", "unique-ids", "stylesheet"];
    assert.ok(supported.includes(spec.type), `Kiểm tra chưa được hỗ trợ ${spec.type}`);
}

await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
let browser;
let failed = 0;
let total = 0;
try {
    browser = await playwright.chromium.launch({ executablePath: browserPath });
    const page = await browser.newPage();
    page.setDefaultTimeout(3500);
    if (process.env.CSE122_BOOTSTRAP_DIR) {
        await page.route("https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/**", async route => {
            const filename = new URL(route.request().url()).pathname.split("/").at(-1);
            if (!["bootstrap.min.css", "bootstrap.bundle.min.js"].includes(filename)) return route.continue();
            await route.fulfill({
                path: path.join(process.env.CSE122_BOOTSTRAP_DIR, filename),
                contentType: filename.endsWith(".css") ? "text/css" : "text/javascript"
            });
        });
    }
    const exercises = process.argv.slice(2);
    const steps = exercises.length ? exercises : Array.from({ length: 11 }, (_, index) => `ex${20 + index}`);
    for (const exercise of steps) {
        assert.match(exercise, /^ex(?:2\d|30)$/);
        const cases = JSON.parse(await fs.readFile(path.join(root, exercise, "docs", "checks.json"), "utf-8"));
        const url = `http://127.0.0.1:${server.address().port}/${exercise}/index.html`;
        for (const [label, spec] of Object.entries(cases)) {
            total++;
            try {
                await page.setViewportSize({ width: spec.width ?? 1280, height: 800 });
                await page.emulateMedia({ colorScheme: spec.scheme ?? "light", reducedMotion: "reduce" });
                await page.goto(url, { waitUntil: "load" });
                await check(page, spec);
            } catch (error) {
                failed++;
                console.error(`${exercise} · ${label}\n${error.message}`);
            }
        }
        console.log(`${exercise} · ${Object.keys(cases).length} kiểm tra`);
    }
} finally {
    await browser?.close();
    server.close();
}
console.log(`${total - failed}/${total} kiểm tra đạt`);
if (failed) process.exitCode = 1;
