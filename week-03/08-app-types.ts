// The first types of the nutrition diary app, from spec/product-spec.md
// Check: npx.cmd tsc

// What kind of food it is. Used only for the search filter.
type FoodCategory =
  | 'breads'
  | 'grains'       // rice, pasta, couscous
  | 'legumes'
  | 'vegetables'
  | 'fruits'
  | 'dairy'
  | 'eggs'
  | 'meat'         // includes chicken
  | 'fish'
  | 'soups'
  | 'spreads'      // hummus, tahini, jam
  | 'fatsAndNuts'
  | 'snacks'       // includes sweets
  | 'drinks'
  | 'readyMeals'   // pizza, burekas
  | 'other';

interface NutritionalPer100 {
  calories: number;
  carbohydrates: number;
  proteins: number;
  fats: number;
}

interface Serving {
  amount: number;
  unit: ServingUnit;
  gramsPerUnit: number;
}

interface Food {
  id: number;
  name: string;
  isFree: boolean;
  category: FoodCategory;
  nutritionalValues: NutritionalPer100;
  servings: Serving[];
  isSoftDeleted: boolean;
}

type NewFood = Omit<Food, 'id' | 'isSoftDeleted'>;

type FoodUpdate = Partial<NewFood>;

type Role = 'user' | 'dietitian' | 'dietitianManager' | 'admin';

interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  roles: Role[];
}

type PublicUser = Omit<User, 'passwordHash'>;

interface MealItem {
  id: number;
  foodId: number;
  unit: ServingUnit;
  amount: number;
  starsSnapshot?: number;
}

interface Meal {
  id: number;
  userId: number;
  mealTime: Date;
  mealItems: MealItem[];
}

type ServingUnit = 'tablespoon' | 'teaspoon' | 'cup' | 'gram' | 'piece' | 'slice';