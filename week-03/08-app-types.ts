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

interface Food {
  id: number;
  name: string;
  isFree: boolean;
  category: FoodCategory;
  nutritionalValues: NutritionalPer100;
  isSoftDeleted: boolean;
}

type NewFood = Omit<Food, 'id' | 'isSoftDeleted'>;

type FoodUpdate = Partial<NewFood>;
