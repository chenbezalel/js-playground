// Generics: functions and types that work with MANY types,
// without losing information about WHICH type.
//
// Run:   node week-03/04-generics.ts
// Check: npx.cmd tsc
//
// Try it: remove the "//" from a line marked "TRY", run the check, read the error.

// ---------------------------------------------------------------
// 1. The problem: `any` loses information
// ---------------------------------------------------------------

// We want ONE function that returns the first item of ANY array.
function firstAny(items: any[]): any {
  return items[0];
}

const firstStars = firstAny([3, 5, 2]);     // hover: what type is it?
const firstFood = firstAny(['apple', 'egg']);

// TypeScript does not know firstStars is a number.
// So it does not stop this mistake:
console.log(firstStars.toUpperCase); // a number has no toUpperCase!

// ---------------------------------------------------------------
// 2. The solution: a type parameter <T>
// ---------------------------------------------------------------

// T is a "type variable": a name for "the type we get".
// Read it as: "first gets an array of T and returns a T".
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const stars = first<number>([3, 5, 2]); // T = number (we wrote it)
const food = first(['apple', 'egg']);   // T = string (inferred!)

// console.log(stars.toUpperCase()); // TRY
console.log(food?.toUpperCase());

// ---------------------------------------------------------------
// 3. Inference of T
// ---------------------------------------------------------------

// Usually you do NOT write <number>.
// TypeScript looks at the arguments and infers T, like it infers `let x = 5`.
function pair<T>(a: T, b: T): T[] {
  return [a, b];
}

const twoNumbers = pair(1, 2);
// const mixed = pair(1, 'two'); // TRY

// ---------------------------------------------------------------
// 4. A generic type
// ---------------------------------------------------------------

// A box that can hold any kind of value.
type ApiResult<T> = {
  ok: boolean;
  data: T;
};

type Meal = { name: string; stars: number };

const mealResult: ApiResult<Meal> = {
  ok: true,
  data: { name: 'Breakfast', stars: 3 },
};

const namesResult: ApiResult<string[]> = {
  ok: true,
  data: ['apple', 'egg'],
};

// mealResult.data.stars → TypeScript knows it is a number.
// const wrong: ApiResult<Meal> = { ok: true, data: 'Breakfast' }; // TRY

// You already used generic types without knowing:
const ids: Array<number> = [1, 2, 3]; // same as number[]
const later: Promise<string> = Promise.resolve('done');

// ---------------------------------------------------------------
// 5. Two type parameters
// ---------------------------------------------------------------

// Takes an array of T, and a function from T to U. Returns an array of U.
function mapAll<T, U>(items: T[], fn: (item: T) => U): U[] {
  const result: U[] = [];
  for (const item of items) {
    result.push(fn(item));
  }
  return result;
}

const lengths = mapAll(['apple', 'egg'], (word) => word.length);

console.log(firstFood, stars, twoNumbers, mealResult, namesResult, ids, later, lengths);
