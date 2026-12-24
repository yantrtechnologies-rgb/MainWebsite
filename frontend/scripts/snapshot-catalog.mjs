// Pre-build step: save a copy of the public catalogue (courses, packages, products,
// clients) into src/data/catalogSnapshot.json. The site shows this copy at once and
// then swaps in the live list, so visitors never wait for the API to wake up.
// If the API cannot be reached, the last saved copy is kept and the build carries on.
// Testimonials are left out on purpose: a deleted review must not come back.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "src/data/catalogSnapshot.json");
const KINDS = ["courses", "packages", "products", "clients"];
const backend = loadEnv("production", root, ["REACT_APP_"]).REACT_APP_BACKEND_URL;
const saved = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};

const fetchKind = async (kind) => {
  try {
    if (!backend) throw new Error("REACT_APP_BACKEND_URL is not set");
    const res = await fetch(`${backend}/api/catalog/${kind}`, { signal: AbortSignal.timeout(60000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = await res.json();
    if (!Array.isArray(items) || !items.length) throw new Error("empty list");
    return items.map(({ created_at, updated_at, ...item }) => item);
  } catch (err) {
    console.warn(`catalogue copy: keeping the saved ${kind} (${err.message})`);
    return saved[kind] ?? [];
  }
};

const lists = await Promise.all(KINDS.map(fetchKind));
const snapshot = Object.fromEntries(KINDS.map((kind, i) => [kind, lists[i]]));
fs.writeFileSync(file, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`catalogue copy: ${KINDS.map((k) => `${snapshot[k].length} ${k}`).join(", ")}`);
