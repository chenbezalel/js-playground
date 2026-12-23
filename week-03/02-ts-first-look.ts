// TypeScript first look: the same bugs, found BEFORE running.
//
// Run it (Node strips the types and runs the JS, it does NOT check them):
//   node week-03/02-ts-first-look.ts
//
// Check it (the TypeScript compiler reads the types and reports errors):
//   npx.cmd tsc   (settings in tsconfig.json, checks all week-03 files)

// Example 1: a type annotation on parameters
function addStars(a: number, b: number) {
  return a + b;
}

console.log(addStars(2, 3));
console.log(addStars(2, '3'));

// Example 2: the warm-up bug from 01-warm-up-reduce.js
const meals = [
  { name: 'toast', stars: 2 },
  { name: 'salad', stars: 1 },
  { name: 'pizza', stars: 4 },
];

const maxStars = meals.reduce((acc, meal) => {
  if (meal.stars > acc) return meal.stars;
}, 0);

console.log(maxStars);
