import assert from "node:assert/strict";
import http from "node:http";

const origin = "https://anubhajasoria.com";
const base = "http://127.0.0.1:3147";
async function get(path, status = 200) {
  const res = await fetch(base + path, { redirect: "manual" });
  assert.equal(res.status, status, path);
  return res;
}
const robots = await (await get("/robots.txt")).text();
assert.ok(robots.includes("Allow: /") && robots.includes("Sitemap: " + origin + "/sitemap.xml"));
const xml = await (await get("/sitemap.xml")).text();
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(new Set(urls).size, urls.length);
const required = ["", "/hire", "/resume", "/jaipur", "/blog", "/case-studies",
  ...["react","nextjs","react-native","firebase","stripe-integration","mvp-development","custom-ecommerce","shopify"].map(s => "/services/" + s)];
for (const path of required) assert.ok(urls.includes(origin + path), path);
const titles = new Set(), summaries = new Set(), graph = new Map(), images = new Set();
for (const url of urls) {
  assert.equal(new URL(url).origin, origin);
  const path = new URL(url).pathname;
  const html = await (await get(path)).text();
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1, path);
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), path);
  assert.ok(html.includes('property="og:url" content="' + url + '"'), path);
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), path);
  assert.match(html, /name="robots" content="index, follow"/);
  images.add(new URL(html.match(/property="og:image" content="([^"]+)"/)[1]).pathname);
  titles.add(html.match(/<title>(.+?)<\/title>/)[1]);
  summaries.add(html.match(/name="description" content="([^"]+)"/)[1]);
  const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(m => JSON.parse(m[1])["@graph"]);
  assert.ok(schema.some(item => item["@type"] === "Person"));
  assert.ok(schema.length >= 3, path);
  const links = [...html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g)].map(m => new URL(m[1],origin).pathname);
  if (path === "/hire") {
    assert.ok(links.includes("/services/shopify"));
    const offers = schema.find(item => item.makesOffer).makesOffer;
    assert.equal(offers.filter(o => /Shopify/.test(o.itemOffered.name)).length, 1);
  }
  if (path === "/services/shopify") {
    assert.ok(schema.some(item => item.mainEntity?.["@type"] === "Service"));
    assert.ok(html.includes("independent redesign concept"));
    for (const version of ["live", "concept"]) {
      const file = "/images/mohini-" + version + ".jpg";
      assert.ok(html.includes('href="' + file + '"'));
      assert.equal((await get(file)).headers.get("content-type"), "image/jpeg");
    }
    assert.ok(html.includes('href="https://mohinicreations.com/"'));
  }
  if (path === "/") {
    assert.ok(html.includes('id="view-haveli"') && links.includes("/resume") && links.includes("/hire"));
    assert.ok(html.includes("/og-haveli.png"));
  }
  if (path === "/resume") {
    assert.ok(html.includes('id="projects"') && links.includes("/"));
    assert.ok(schema.some(item => item["@type"] === "ProfilePage" && item.url === url));
  }
  graph.set(path, links);
}
assert.equal(titles.size, urls.length);
assert.equal(summaries.size, urls.length);
for (const image of images) await get(image);
const visited = new Set(["/"]);
for (const path of visited) {
  for (const link of graph.get(path)) {
    if (link.endsWith(".pdf") || link.endsWith(".jpg")) { await get(link); continue; }
    assert.ok(graph.has(link), path + " links to " + link);
    visited.add(link);
  }
}
assert.equal(visited.size, urls.length);
for (const path of ["/no-such-page", "/blog/no-such-post", "/services/react/more"]) {
  assert.match(await (await get(path,404)).text(), /name="robots" content="noindex/);
}
assert.ok(!urls.includes(origin + "/haveli"));
assert.equal((await get("/haveli",308)).headers.get("location"), "/");
assert.equal((await get("/haveli?view=courtyard",308)).headers.get("location"), "/?view=courtyard");
assert.equal((await get("/work",308)).headers.get("location"), "/resume#projects");
assert.equal((await get("/hire/",308)).headers.get("location"), "/hire");
const res = await new Promise((resolve,reject) => http.get(base + "/hire?ref=test",
  { headers: { host: "www.anubhajasoria.com" } },resolve).on("error",reject));
assert.equal(res.statusCode,308);
assert.equal(res.headers.location,origin + "/hire?ref=test");
res.resume();
console.log(visited.size, "reachable canonical pages. Metadata, crawl files, links, redirects and 404 checks passed.");
