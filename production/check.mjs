import assert from "node:assert/strict";
import worker from "./worker.mjs";
const host = "https://www.smarterlogicweb.com";
const get = (p, env={}, method="GET") => worker.fetch(new Request(host+p,{method}),env);
for (const p of ["/","/en","/services","/en/services","/contact","/en/contact","/projets","/en/projects","/mentions-legales","/en/legal-notice"]) {
  const res = get(p);
  assert.equal(res.status,200);
  assert.match(res.headers.get("X-Robots-Tag"),/noindex/);
  assert.doesNotMatch(await res.text(),/mailto:|tel:|wa\.me|99\s*€|€99|<form|<script/i);
}
assert.equal(get("/api/contact",{},"POST").status,503);
assert.equal(get("/inconnue").status,404);
assert.match(await get("/robots.txt",{INDEXING:"approved"}).text(),/Allow: \//);
assert.match(await get("/contact",{PUBLIC_CONTACT_URL:"https://example.org/business"}).text(),/href="https:\/\/example.org\/business"/);
assert.doesNotMatch(await get("/contact",{PUBLIC_CONTACT_URL:"javascript:alert(1)"}).text(),/javascript:/);
console.log("10 pages and contact, indexing and error checks passed");
