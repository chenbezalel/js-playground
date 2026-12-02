// Warm-up: reduce (week 2 review)
// Predict the value of acc after each round BEFORE running:
//   node week-03/01-warm-up-reduce.js

const meals = [
  { name: 'toast', stars: 2 },
  { name: 'salad', stars: 1 },
  { name: 'pizza', stars: 4 },
];

// Goal: find the highest number of stars in one meal.
const maxStars = meals.reduce((acc, meal) => {
  if (meal.stars > acc) return meal.stars;
}, 0);

console.log(maxStars);
