import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const ingredients = pgTable("ingredients", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  category: text("category").notNull(), // vegetables, proteins, grains, dairy, spices, etc.
});

export const userIngredients = pgTable("user_ingredients", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  ingredientId: varchar("ingredient_id").notNull(),
});

export const recipes = pgTable("recipes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  cookTime: integer("cook_time").notNull(), // in minutes
  servings: integer("servings").notNull(),
  difficulty: text("difficulty").notNull(), // easy, medium, hard
  cuisine: text("cuisine").notNull(),
  dietary: text("dietary").array(), // vegetarian, vegan, gluten-free, etc.
  ingredients: jsonb("ingredients").notNull(), // array of {name, amount, unit}
  instructions: text("instructions").array().notNull(),
  nutrition: jsonb("nutrition"), // {calories, protein, carbs, fat}
  imageUrl: text("image_url"),
  rating: integer("rating").default(0), // 1-5 stars
});

export const userFavorites = pgTable("user_favorites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  recipeId: varchar("recipe_id").notNull(),
});

export const shoppingListItems = pgTable("shopping_list_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  ingredientName: text("ingredient_name").notNull(),
  amount: text("amount"),
  unit: text("unit"),
  completed: boolean("completed").default(false),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertIngredientSchema = createInsertSchema(ingredients).pick({
  name: true,
  category: true,
});

export const insertUserIngredientSchema = createInsertSchema(userIngredients).pick({
  userId: true,
  ingredientId: true,
});

export const insertRecipeSchema = createInsertSchema(recipes).pick({
  title: true,
  description: true,
  cookTime: true,
  servings: true,
  difficulty: true,
  cuisine: true,
  dietary: true,
  ingredients: true,
  instructions: true,
  nutrition: true,
  imageUrl: true,
  rating: true,
});

export const insertUserFavoriteSchema = createInsertSchema(userFavorites).pick({
  userId: true,
  recipeId: true,
});

export const insertShoppingListItemSchema = createInsertSchema(shoppingListItems).pick({
  userId: true,
  ingredientName: true,
  amount: true,
  unit: true,
  completed: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertIngredient = z.infer<typeof insertIngredientSchema>;
export type Ingredient = typeof ingredients.$inferSelect;

export type InsertUserIngredient = z.infer<typeof insertUserIngredientSchema>;
export type UserIngredient = typeof userIngredients.$inferSelect;

export type InsertRecipe = z.infer<typeof insertRecipeSchema>;
export type Recipe = typeof recipes.$inferSelect;

export type InsertUserFavorite = z.infer<typeof insertUserFavoriteSchema>;
export type UserFavorite = typeof userFavorites.$inferSelect;

export type InsertShoppingListItem = z.infer<typeof insertShoppingListItemSchema>;
export type ShoppingListItem = typeof shoppingListItems.$inferSelect;

// Recipe ingredient type for the JSON field
export type RecipeIngredient = {
  name: string;
  amount: string;
  unit: string;
};

// Nutrition type for the JSON field
export type Nutrition = {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
};
