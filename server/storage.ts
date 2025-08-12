import { 
  type User, 
  type InsertUser, 
  type Ingredient, 
  type InsertIngredient,
  type UserIngredient,
  type InsertUserIngredient,
  type Recipe,
  type InsertRecipe,
  type UserFavorite,
  type InsertUserFavorite,
  type ShoppingListItem,
  type InsertShoppingListItem,
  type RecipeIngredient,
  type Nutrition
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Ingredient methods
  getAllIngredients(): Promise<Ingredient[]>;
  getIngredientsByCategory(category: string): Promise<Ingredient[]>;
  createIngredient(ingredient: InsertIngredient): Promise<Ingredient>;
  getIngredientByName(name: string): Promise<Ingredient | undefined>;

  // User ingredient methods
  getUserIngredients(userId: string): Promise<Ingredient[]>;
  addUserIngredient(userIngredient: InsertUserIngredient): Promise<UserIngredient>;
  removeUserIngredient(userId: string, ingredientId: string): Promise<boolean>;

  // Recipe methods
  getAllRecipes(): Promise<Recipe[]>;
  getRecipeById(id: string): Promise<Recipe | undefined>;
  getRecipesByFilters(filters: {
    cuisine?: string;
    dietary?: string[];
    maxTime?: number;
    difficulty?: string;
  }): Promise<Recipe[]>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;

  // User favorites methods
  getUserFavorites(userId: string): Promise<Recipe[]>;
  addToFavorites(favorite: InsertUserFavorite): Promise<UserFavorite>;
  removeFromFavorites(userId: string, recipeId: string): Promise<boolean>;
  isRecipeFavorited(userId: string, recipeId: string): Promise<boolean>;

  // Shopping list methods
  getShoppingList(userId: string): Promise<ShoppingListItem[]>;
  addToShoppingList(item: InsertShoppingListItem): Promise<ShoppingListItem>;
  updateShoppingListItem(id: string, updates: Partial<ShoppingListItem>): Promise<ShoppingListItem | undefined>;
  removeFromShoppingList(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private ingredients: Map<string, Ingredient>;
  private userIngredients: Map<string, UserIngredient>;
  private recipes: Map<string, Recipe>;
  private userFavorites: Map<string, UserFavorite>;
  private shoppingListItems: Map<string, ShoppingListItem>;

  constructor() {
    this.users = new Map();
    this.ingredients = new Map();
    this.userIngredients = new Map();
    this.recipes = new Map();
    this.userFavorites = new Map();
    this.shoppingListItems = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Seed ingredients
    const ingredientData = [
      { name: "Chicken Breast", category: "proteins" },
      { name: "Tomatoes", category: "vegetables" },
      { name: "Garlic", category: "vegetables" },
      { name: "Rice", category: "grains" },
      { name: "Bell Peppers", category: "vegetables" },
      { name: "Onions", category: "vegetables" },
      { name: "Olive Oil", category: "oils" },
      { name: "Basil", category: "herbs" },
      { name: "Pasta", category: "grains" },
      { name: "Parmesan", category: "dairy" },
      { name: "Eggs", category: "proteins" },
      { name: "Green Onions", category: "vegetables" },
      { name: "Soy Sauce", category: "condiments" },
      { name: "Vegetable Oil", category: "oils" },
      { name: "Carrots", category: "vegetables" },
      { name: "Broccoli", category: "vegetables" },
      { name: "Beef", category: "proteins" },
      { name: "Salmon", category: "proteins" },
      { name: "Potatoes", category: "vegetables" },
      { name: "Cheese", category: "dairy" }
    ];

    ingredientData.forEach(data => {
      const id = randomUUID();
      this.ingredients.set(id, { id, ...data });
    });

    // Seed recipes
    const recipeData: InsertRecipe[] = [
      {
        title: "Chicken & Vegetable Stir Fry",
        description: "A quick and healthy stir-fry using fresh vegetables and tender chicken, perfect for weeknight dinners.",
        cookTime: 25,
        servings: 4,
        difficulty: "easy",
        cuisine: "Asian",
        dietary: [],
        ingredients: [
          { name: "Chicken Breast", amount: "2", unit: "lbs" },
          { name: "Bell Peppers", amount: "2", unit: "pieces" },
          { name: "Garlic", amount: "3", unit: "cloves" },
          { name: "Soy Sauce", amount: "2", unit: "tbsp" },
          { name: "Vegetable Oil", amount: "1", unit: "tbsp" }
        ] as RecipeIngredient[],
        instructions: [
          "Heat oil in a large wok or skillet over medium-high heat.",
          "Add chicken and cook for 5-7 minutes until browned and cooked through.",
          "Add garlic and bell peppers. Stir-fry for 3-4 minutes until peppers are tender-crisp.",
          "Add soy sauce and toss everything together. Cook for another 1-2 minutes.",
          "Serve immediately over rice or noodles. Enjoy!"
        ],
        nutrition: { calories: 285, protein: 32, carbs: 12, fat: 12 } as Nutrition,
        imageUrl: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        rating: 5
      },
      {
        title: "Tomato Basil Pasta",
        description: "Classic Italian comfort food with fresh tomatoes, aromatic basil, and al dente pasta.",
        cookTime: 20,
        servings: 2,
        difficulty: "easy",
        cuisine: "Italian",
        dietary: ["vegetarian"],
        ingredients: [
          { name: "Pasta", amount: "8", unit: "oz" },
          { name: "Tomatoes", amount: "4", unit: "large" },
          { name: "Garlic", amount: "3", unit: "cloves" },
          { name: "Basil", amount: "1/4", unit: "cup" },
          { name: "Parmesan", amount: "1/2", unit: "cup" },
          { name: "Olive Oil", amount: "2", unit: "tbsp" }
        ] as RecipeIngredient[],
        instructions: [
          "Cook pasta according to package directions until al dente.",
          "Heat olive oil in a large pan over medium heat.",
          "Add minced garlic and cook for 1 minute until fragrant.",
          "Add diced tomatoes and cook for 5-7 minutes until softened.",
          "Toss in cooked pasta, fresh basil, and parmesan cheese.",
          "Serve immediately with extra parmesan if desired."
        ],
        nutrition: { calories: 420, protein: 18, carbs: 65, fat: 12 } as Nutrition,
        imageUrl: "https://pixabay.com/get/g194ef8c25ad67c41f5b2b60e6a24704e91cefe1ba5116066be5a4570e2acf9896e37ce191cf0b16a2c23e543e929edab2e4972c125504222b5e754dc4fb38760_1280.jpg",
        rating: 5
      },
      {
        title: "Chicken Fried Rice",
        description: "A satisfying one-pan meal with fluffy rice, tender chicken, and colorful vegetables.",
        cookTime: 30,
        servings: 4,
        difficulty: "medium",
        cuisine: "Asian",
        dietary: [],
        ingredients: [
          { name: "Chicken Breast", amount: "1", unit: "lb" },
          { name: "Rice", amount: "2", unit: "cups" },
          { name: "Eggs", amount: "2", unit: "pieces" },
          { name: "Green Onions", amount: "3", unit: "stalks" },
          { name: "Garlic", amount: "2", unit: "cloves" },
          { name: "Soy Sauce", amount: "3", unit: "tbsp" },
          { name: "Vegetable Oil", amount: "2", unit: "tbsp" }
        ] as RecipeIngredient[],
        instructions: [
          "Cook rice according to package directions and let cool.",
          "Heat oil in a large wok or skillet over high heat.",
          "Add diced chicken and cook until golden brown.",
          "Push chicken to one side, scramble eggs on the other side.",
          "Add rice, garlic, and soy sauce. Stir-fry for 5 minutes.",
          "Garnish with green onions and serve hot."
        ],
        nutrition: { calories: 380, protein: 25, carbs: 45, fat: 10 } as Nutrition,
        imageUrl: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        rating: 4
      }
    ];

    recipeData.forEach(data => {
      const id = randomUUID();
      this.recipes.set(id, { id, ...data });
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Ingredient methods
  async getAllIngredients(): Promise<Ingredient[]> {
    return Array.from(this.ingredients.values());
  }

  async getIngredientsByCategory(category: string): Promise<Ingredient[]> {
    return Array.from(this.ingredients.values()).filter(
      ingredient => ingredient.category === category
    );
  }

  async createIngredient(insertIngredient: InsertIngredient): Promise<Ingredient> {
    const id = randomUUID();
    const ingredient: Ingredient = { id, ...insertIngredient };
    this.ingredients.set(id, ingredient);
    return ingredient;
  }

  async getIngredientByName(name: string): Promise<Ingredient | undefined> {
    return Array.from(this.ingredients.values()).find(
      ingredient => ingredient.name.toLowerCase() === name.toLowerCase()
    );
  }

  // User ingredient methods
  async getUserIngredients(userId: string): Promise<Ingredient[]> {
    const userIngredientIds = Array.from(this.userIngredients.values())
      .filter(ui => ui.userId === userId)
      .map(ui => ui.ingredientId);
    
    return userIngredientIds.map(id => this.ingredients.get(id)!).filter(Boolean);
  }

  async addUserIngredient(insertUserIngredient: InsertUserIngredient): Promise<UserIngredient> {
    const id = randomUUID();
    const userIngredient: UserIngredient = { id, ...insertUserIngredient };
    this.userIngredients.set(id, userIngredient);
    return userIngredient;
  }

  async removeUserIngredient(userId: string, ingredientId: string): Promise<boolean> {
    const entry = Array.from(this.userIngredients.entries()).find(
      ([_, ui]) => ui.userId === userId && ui.ingredientId === ingredientId
    );
    
    if (entry) {
      this.userIngredients.delete(entry[0]);
      return true;
    }
    return false;
  }

  // Recipe methods
  async getAllRecipes(): Promise<Recipe[]> {
    return Array.from(this.recipes.values());
  }

  async getRecipeById(id: string): Promise<Recipe | undefined> {
    return this.recipes.get(id);
  }

  async getRecipesByFilters(filters: {
    cuisine?: string;
    dietary?: string[];
    maxTime?: number;
    difficulty?: string;
  }): Promise<Recipe[]> {
    return Array.from(this.recipes.values()).filter(recipe => {
      if (filters.cuisine && recipe.cuisine !== filters.cuisine) return false;
      if (filters.maxTime && recipe.cookTime > filters.maxTime) return false;
      if (filters.difficulty && recipe.difficulty !== filters.difficulty) return false;
      if (filters.dietary && filters.dietary.length > 0) {
        const hasAllDietary = filters.dietary.every(diet => recipe.dietary?.includes(diet));
        if (!hasAllDietary) return false;
      }
      return true;
    });
  }

  async createRecipe(insertRecipe: InsertRecipe): Promise<Recipe> {
    const id = randomUUID();
    const recipe: Recipe = { id, ...insertRecipe };
    this.recipes.set(id, recipe);
    return recipe;
  }

  // User favorites methods
  async getUserFavorites(userId: string): Promise<Recipe[]> {
    const favoriteRecipeIds = Array.from(this.userFavorites.values())
      .filter(fav => fav.userId === userId)
      .map(fav => fav.recipeId);
    
    return favoriteRecipeIds.map(id => this.recipes.get(id)!).filter(Boolean);
  }

  async addToFavorites(insertFavorite: InsertUserFavorite): Promise<UserFavorite> {
    const id = randomUUID();
    const favorite: UserFavorite = { id, ...insertFavorite };
    this.userFavorites.set(id, favorite);
    return favorite;
  }

  async removeFromFavorites(userId: string, recipeId: string): Promise<boolean> {
    const entry = Array.from(this.userFavorites.entries()).find(
      ([_, fav]) => fav.userId === userId && fav.recipeId === recipeId
    );
    
    if (entry) {
      this.userFavorites.delete(entry[0]);
      return true;
    }
    return false;
  }

  async isRecipeFavorited(userId: string, recipeId: string): Promise<boolean> {
    return Array.from(this.userFavorites.values()).some(
      fav => fav.userId === userId && fav.recipeId === recipeId
    );
  }

  // Shopping list methods
  async getShoppingList(userId: string): Promise<ShoppingListItem[]> {
    return Array.from(this.shoppingListItems.values()).filter(
      item => item.userId === userId
    );
  }

  async addToShoppingList(insertItem: InsertShoppingListItem): Promise<ShoppingListItem> {
    const id = randomUUID();
    const item: ShoppingListItem = { id, ...insertItem };
    this.shoppingListItems.set(id, item);
    return item;
  }

  async updateShoppingListItem(id: string, updates: Partial<ShoppingListItem>): Promise<ShoppingListItem | undefined> {
    const item = this.shoppingListItems.get(id);
    if (item) {
      const updatedItem = { ...item, ...updates };
      this.shoppingListItems.set(id, updatedItem);
      return updatedItem;
    }
    return undefined;
  }

  async removeFromShoppingList(id: string): Promise<boolean> {
    return this.shoppingListItems.delete(id);
  }
}

export const storage = new MemStorage();
