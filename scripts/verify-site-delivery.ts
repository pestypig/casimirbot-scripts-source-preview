import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { once } from "node:events";
import { build } from "esbuild";
import express from "express";
import { serveStatic, serveStaticAssets } from "../server/static";

const repoRoot = path.resolve(import.meta.dirname, "..");
assert.ok(existsSync(path.join(repoRoot, "dist/site/index.html")),
  "Build the separate public site before verifying its delivery");

const previous = {
  NODE_ENV: process.env.NODE_ENV,
  CASIMIR_PUBLIC_SITE_ONLY: process.env.CASIMIR_PUBLIC_SITE_ONLY,
  CASIMIR_DESKTOP_HOST: process.env.CASIMIR_DESKTOP_HOST,
};
process.env.NODE_ENV = "production";
process.env.CASIMIR_PUBLIC_SITE_ONLY = "1";
delete process.env.CASIMIR_DESKTOP_HOST;

const app = express();
serveStaticAssets(app);
serveStatic(app);
const server = app.listen(0, "127.0.0.1");

try {
  await once(server, "listening");
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const base = `http://127.0.0.1:${address.port}`;
  const root = await fetch(base);
  assert.equal(root.status, 200);
  const html = await root.text();
  assert.match(html, /<title>CasimirBot<\/title>/u);
  assert.doesNotMatch(html, /\/src\/main\.tsx|warp-engine\.js|Starting Helix/u);

  const asset = html.match(/src="(\/assets\/[^"\s]+\.js)"/u)?.[1];
  assert.ok(asset, "The site entry must point to its own compiled asset");
  const script = await fetch(`${base}${asset}`);
  assert.equal(script.status, 200);
  assert.match(script.headers.get("content-type") ?? "", /javascript/u);
  const siteScript = await script.text();
  assert.ok(siteScript.length > 0,
    "The compiled site asset must not be empty");
  assert.match(siteScript, /CasimirBot service room/u,
    "The public-site entry must retain the minimal room presence view");

  // The HTML entry can load even when an imported Jobs module is missing or blocked.
  // Resolve both static and lazy imports without writing a second bundle.
  const { metafile } = await build({
    absWorkingDir: path.join(repoRoot, "dist/site"),
    entryPoints: [asset.slice(1)],
    platform: "browser",
    format: "esm",
    bundle: true,
    write: false,
    metafile: true,
  });
  for (const file of Object.keys(metafile.inputs)) {
    assert.match(file, /^assets\/[\w.-]+\.js$/u, `Unexpected site module: ${file}`);
    assert.doesNotMatch(file, /\/__vite-browser-external/u,
      "A Node-only import leaked into the public browser module graph");
    if (`/${file}` === asset) continue;
    const chunk = await fetch(`${base}/${file}`, { redirect: "manual" });
    assert.equal(chunk.status, 200, `Missing site module: ${file}`);
    assert.match(chunk.headers.get("content-type") ?? "", /javascript/u, `Invalid site module: ${file}`);
    assert.ok((await chunk.text()).trim(), `Empty site module: ${file}`);
  }

  const gettingStarted = await fetch(`${base}/getting-started`);
  assert.equal(gettingStarted.status, 200);
  assert.ok((await gettingStarted.text()).includes(asset),
    "The Getting Started route must serve the compiled public site");
  for (const section of ["friends-and-shared-chats", "minecraft-companion-with-friends"]) {
    assert.ok(siteScript.includes(`#${section}`) && siteScript.includes(`id:"${section}"`),
      `The compiled guide must contain the ${section} link and its destination`);
  }
  for (const dependency of [
    "https://fabricmc.net/use/server/",
    "https://modrinth.com/mod/fabric-api/version/0.136.1%2B1.21.8",
  ]) {
    assert.ok(siteScript.includes(dependency), `The Minecraft guide must link to ${dependency}`);
  }

  const roomEntry = await fetch(`${base}/desktop?service_room=shared_realtime_room%3Aexact`);
  assert.equal(roomEntry.status, 200);
  assert.match(await roomEntry.text(), /<title>CasimirBot<\/title>/u);

  const explanation = html.match(/<section\b[^>]*\bid="how-it-works"[^>]*>([\s\S]*?)<\/section>/u)?.[1];
  assert.ok(explanation, "The homepage must explain how the agent works");
  const timeline = explanation.match(/<figure\b[^>]*>([\s\S]*?)<\/figure>/u)?.[1];
  assert.ok(timeline, "The reasoning explanation must include the timeline");
  assert.match(timeline, /role="img"[^>]+aria-label="[^"]+"/u, "Describe the timeline for screen readers");
  assert.match(timeline, /<svg\b[\s\S]*<path\b/u, "The timeline must draw its activity bars");
  for (const role of ["Perception", "AI planning", "Execution", "Verification"]) {
    assert.ok(timeline.includes(`>${role}<`), `Missing timeline role: ${role}`);
  }
  assert.doesNotMatch(timeline, /(?:Advis[eo]r|Reviewer) AI/iu,
    "Only show roles active in the current companion");
  assert.match(html, /<a\b[^>]*\bhref="\/remote-work"[^>]*>[^<>\s][^<>]*<\/a>/u,
    "The homepage must link to the remote-work demo");
  for (const route of ["/remote-work", "/remote-work/pilot", "/remote-work/pilot/session"]) {
    const response = await fetch(`${base}${route}`, { redirect: "manual" });
    assert.equal(response.status, 200, `${route} must serve the standalone site entry`);
    assert.ok((await response.text()).includes(asset));
  }

  for (const route of ["/agent-access", "/docs/private.md"]) {
    const response = await fetch(`${base}${route}`, { redirect: "manual" });
    assert.equal(response.status, 302, `${route} must not serve a workstation page`);
    assert.equal(response.headers.get("location"), "/");
    await response.arrayBuffer();
  }
  console.log("Verified the public entry, imported modules, reasoning timeline, guide links, room presence, job demo, assets and workstation redirects.");
} finally {
  if (server.listening)
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  for (const [key, value] of Object.entries(previous)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}
