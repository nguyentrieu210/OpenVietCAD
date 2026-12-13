import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = await readFile(new URL("../web/sw.js", import.meta.url), "utf8");

function worker(scope, version, caches) {
  const handlers = {};
  let claimed = false;
  const self = {
    registration: { scope },
    addEventListener: (type, handler) => { handlers[type] = handler; },
    clients: { claim: async () => { claimed = true; } },
  };
  runInNewContext(source.replace('CACHE_VERSION = "v1"', 'CACHE_VERSION = "' + version + '"'), {
    URL, self, caches: {
      keys: async () => [...caches.keys()],
      delete: async name => caches.delete(name),
      open: async name => ({
        addAll: async ([url]) => caches.set(name, url),
      }),
    },
  });
  return async type => {
    let pending;
    handlers[type]({ waitUntil: promise => { pending = promise; } });
    await pending;
    assert.equal(claimed, type === "activate");
  };
}

test("CAD evicts only obsolete versions belonging to the current scope", async () => {
  const a = "https://example.test/app/";
  const b = "https://example.test/app/other/";
  const caches = new Map([["erp-offline", "other"], ["ocs-app-v1", "legacy"]]);
  await worker(a, "old", caches)("install");
  await worker(b, "old", caches)("install");
  const next = worker(a, "new", caches);
  await next("install");
  assert.equal(caches.size, 5);
  const current = [...caches.keys()].at(-1);
  await next("activate");
  assert.deepEqual([...caches.values()], ["other", "legacy", b, a]);
  assert.equal(caches.get(current), a);
});
