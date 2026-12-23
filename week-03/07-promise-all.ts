// Week 2 – Session 3 (No AI): Promise.all  →  Week 3: add TypeScript types
// Run:   node week-03/07-promise-all.ts
// Check: npx.cmd tsc
//
// promiseAll(items) works like Promise.all (do not use Promise.all itself).
// It gets an array and returns a NEW promise.
// - When all items succeed, it resolves with an array of their values,
//   in the same order as the input array.
// - When one item fails, it rejects right away, with that error.
// - An empty array resolves with [].
// - Items that are not promises count as values that already succeeded.

function promiseAll<T>(items: (T | Promise<T>)[]) : Promise<T[]> {
  let successCount = 0;
  const results: T[] = [];

  return new Promise((resolve, reject) => {
    if (items.length === 0) return resolve([]);
    items.forEach((item, index) => {
      Promise.resolve(item)
        .then((res) => {
          results[index] = res;
          successCount += 1;
          if (successCount === items.length) resolve(results);
        })
        .catch(reject)
    });
  });
}

// ---------------------------------------------------------------
// Checks – no need to change anything below this line
// (Claude added types to the checks code. Your job: the function above.)
// ---------------------------------------------------------------

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// A promise that succeeds with `value` after `ms`
const later = <T>(value: T, ms: number) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));

// A promise that fails with `error` after `ms`
const failLater = (error: unknown, ms: number) =>
  new Promise<never>((resolve, reject) => setTimeout(() => reject(error), ms));

type Settled = { status: string; value?: unknown; error?: unknown };

// Waits for the result, but not forever.
// Returns { status: 'fulfilled', value }, { status: 'rejected', error },
// { status: 'still pending' } or { status: 'not a promise' }
async function settle(result: unknown, ms = 500): Promise<Settled> {
  if (!(result instanceof Promise)) {
    return { status: 'not a promise' };
  }
  const outcome = result.then(
    (value): Settled => ({ status: 'fulfilled', value }),
    (error): Settled => ({ status: 'rejected', error }),
  );
  const timeout = wait(ms).then((): Settled => ({ status: 'still pending' }));
  return Promise.race([outcome, timeout]);
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

// `process` is a Node.js object. This line tells TypeScript it exists.
declare const process: { on(event: string, listener: (err: unknown) => void): void };

// An error in the checked code should not stop the checks
process.on('uncaughtException', (err) => {
  console.log(`  error: ${(err as Error).message}`);
});
process.on('unhandledRejection', (err) => {
  console.log(`  unhandled rejection: ${err instanceof Error ? err.message : err}`);
});

const checks = [
  {
    name: 'returns a promise',
    async run() {
      const result = promiseAll([later(1, 10)]);
      return result instanceof Promise;
    },
  },
  {
    name: 'resolves with all the values',
    async run() {
      const r = await settle(promiseAll([later(1, 10), later(2, 10), later(3, 10)]));
      return r.status === 'fulfilled' && same(r.value, [1, 2, 3]);
    },
  },
  {
    name: 'keeps the input order when items finish out of order',
    async run() {
      const r = await settle(promiseAll([later('a', 60), later('b', 10), later('c', 30)]));
      return r.status === 'fulfilled' && same(r.value, ['a', 'b', 'c']);
    },
  },
  {
    name: 'waits for the slowest item',
    async run() {
      const result = promiseAll([later('fast', 10), later('slow', 100)]);
      const early = await settle(result, 50);
      const final = await settle(result);
      return early.status === 'still pending'
        && final.status === 'fulfilled'
        && same(final.value, ['fast', 'slow']);
    },
  },
  {
    name: 'rejects with the error of the item that failed',
    async run() {
      const error = new Error('boom');
      const r = await settle(promiseAll([later(1, 10), failLater(error, 20), later(3, 30)]));
      return r.status === 'rejected' && r.error === error;
    },
  },
  {
    name: 'rejects right away, without waiting for the others',
    async run() {
      const error = new Error('fast fail');
      const r = await settle(promiseAll([later('slow', 300), failLater(error, 20)]), 100);
      return r.status === 'rejected' && r.error === error;
    },
  },
  {
    name: 'empty array resolves with []',
    async run() {
      const r = await settle(promiseAll([]));
      return r.status === 'fulfilled' && same(r.value, []);
    },
  },
  {
    name: 'accepts values that are not promises',
    async run() {
      const r = await settle(promiseAll([1, later('two', 20), 'three']));
      return r.status === 'fulfilled' && same(r.value, [1, 'two', 'three']);
    },
  },
];

async function main() {
  let passed = 0;
  for (const check of checks) {
    let ok = false;
    try {
      ok = await check.run();
    } catch (err) {
      console.log(`  error: ${(err as Error).message}`);
    }
    if (ok) passed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${check.name}`);
  }
  console.log(`\n${passed}/${checks.length} checks passed`);
}

main();
