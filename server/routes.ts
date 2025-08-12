import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertIngredientSchema, insertUserIngredientSchema, insertUserFavoriteSchema, insertShoppingListItemSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all ingredients
  app.get("/api/ingredients", async (req, res) => {
    try {
      const ingredients = await storage.getAllIngredients();
      res.json(ingredients);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch ingredients" });
    }
  });

  // Get ingredients by category
  app.get("/api/ingredients/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const ingredients = await storage.getIngredientsByCategory(category);
      res.json(ingredients);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch ingredients by category" });
    }
  });

  // Get user ingredients (for demo, using a default user ID)
  app.get("/api/user-ingredients", async (req, res) => {
    try {
      const userId = "demo-user"; // In a real app, this would come from authentication
      const ingredients = await storage.getUserIngredients(userId);
      res.json(ingredients);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user ingredients" });
    }
  });

  // Add ingredient to user's kitchen
  app.post("/api/user-ingredients", async (req, res) => {
    try {
      const userId = "demo-user";
      const { ingredientName } = req.body;
      
      // Find or create ingredient
      let ingredient = await storage.getIngredientByName(ingredientName);
      if (!ingredient) {
        ingredient = await storage.createIngredient({
          name: ingredientName,
          category: "other"
        });
      }

      // Add to user's ingredients
      await storage.addUserIngredient({
        userId,
        ingredientId: ingredient.id
      });

      res.json({ success: true, ingredient });
    } catch (error) {
      res.status(500).json({ error: "Failed to add ingredient" });
    }
  });

  // Remove ingredient from user's kitchen
  app.delete("/api/user-ingredients/:ingredientId", async (req, res) => {
    try {
      const userId = "demo-user";
      const { ingredientId } = req.params;
      
      const success = await storage.removeUserIngredient(userId, ingredientId);
      res.json({ success });
    } catch (error) {
      res.status(500).json({ error: "Failed to remove ingredient" });
    }
  });

  // Get all recipes with optional filters
  app.get("/api/recipes", async (req, res) => {
    try {
      const { cuisine, dietary, maxTime, difficulty } = req.query;
      
      const filters: any = {};
      if (cuisine && cuisine !== "All") filters.cuisine = cuisine;
      if (dietary && dietary !== "Any") filters.dietary = [dietary as string];
      if (maxTime) {
        const timeMap: { [key: string]: number } = {
          "Under 30 min": 30,
          "30-60 min": 60
        };
        filters.maxTime = timeMap[maxTime as string];
      }
      if (difficulty && difficulty !== "Any") filters.difficulty = difficulty;

      const recipes = Object.keys(filters).length > 0 
        ? await storage.getRecipesByFilters(filters)
        : await storage.getAllRecipes();

      // Calculate compatibility with user ingredients for demo
      const userId = "demo-user";
      const userIngredients = await storage.getUserIngredients(userId);
      const userIngredientNames = userIngredients.map(ing => ing.name.toLowerCase());

      const recipesWithCompatibility = recipes.map(recipe => {
        const recipeIngredientNames = recipe.ingredients.map((ing: any) => ing.name.toLowerCase());
        const matchCount = recipeIngredientNames.filter(name => 
          userIngredientNames.includes(name)
        ).length;
        const compatibility = Math.round((matchCount / recipeIngredientNames.length) * 100);
        
        return {
          ...recipe,
          compatibility,
          missingIngredients: recipeIngredientNames.filter(name => 
            !userIngredientNames.includes(name)
          ).length
        };
      });

      // Sort by compatibility (highest first)
      recipesWithCompatibility.sort((a, b) => b.compatibility - a.compatibility);

      res.json(recipesWithCompatibility);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recipes" });
    }
  });

  // Get recipe by ID
  app.get("/api/recipes/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const recipe = await storage.getRecipeById(id);
      
      if (!recipe) {
        return res.status(404).json({ error: "Recipe not found" });
      }

      // Add compatibility info
      const userId = "demo-user";
      const userIngredients = await storage.getUserIngredients(userId);
      const userIngredientNames = userIngredients.map(ing => ing.name.toLowerCase());
      
      const recipeWithIngredientStatus = {
        ...recipe,
        ingredients: recipe.ingredients.map((ing: any) => ({
          ...ing,
          available: userIngredientNames.includes(ing.name.toLowerCase())
        }))
      };

      res.json(recipeWithIngredientStatus);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recipe" });
    }
  });

  // Get user favorites
  app.get("/api/favorites", async (req, res) => {
    try {
      const userId = "demo-user";
      const favorites = await storage.getUserFavorites(userId);
      res.json(favorites);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch favorites" });
    }
  });

  // Add recipe to favorites
  app.post("/api/favorites", async (req, res) => {
    try {
      const userId = "demo-user";
      const { recipeId } = req.body;
      
      await storage.addToFavorites({ userId, recipeId });
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to add to favorites" });
    }
  });

  // Remove from favorites
  app.delete("/api/favorites/:recipeId", async (req, res) => {
    try {
      const userId = "demo-user";
      const { recipeId } = req.params;
      
      const success = await storage.removeFromFavorites(userId, recipeId);
      res.json({ success });
    } catch (error) {
      res.status(500).json({ error: "Failed to remove from favorites" });
    }
  });

  // Check if recipe is favorited
  app.get("/api/favorites/:recipeId/status", async (req, res) => {
    try {
      const userId = "demo-user";
      const { recipeId } = req.params;
      
      const isFavorited = await storage.isRecipeFavorited(userId, recipeId);
      res.json({ isFavorited });
    } catch (error) {
      res.status(500).json({ error: "Failed to check favorite status" });
    }
  });

  // Get shopping list
  app.get("/api/shopping-list", async (req, res) => {
    try {
      const userId = "demo-user";
      const items = await storage.getShoppingList(userId);
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch shopping list" });
    }
  });

  // Add to shopping list
  app.post("/api/shopping-list", async (req, res) => {
    try {
      const userId = "demo-user";
      const { ingredientName, amount, unit } = req.body;
      
      const item = await storage.addToShoppingList({
        userId,
        ingredientName,
        amount,
        unit,
        completed: false
      });
      
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to add to shopping list" });
    }
  });

  // Update shopping list item
  app.patch("/api/shopping-list/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const item = await storage.updateShoppingListItem(id, updates);
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to update shopping list item" });
    }
  });

  // Remove from shopping list
  app.delete("/api/shopping-list/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.removeFromShoppingList(id);
      res.json({ success });
    } catch (error) {
      res.status(500).json({ error: "Failed to remove from shopping list" });
    }
  });

  // Add missing ingredients from recipe to shopping list
  app.post("/api/recipes/:id/add-missing", async (req, res) => {
    try {
      const userId = "demo-user";
      const { id } = req.params;
      
      const recipe = await storage.getRecipeById(id);
      if (!recipe) {
        return res.status(404).json({ error: "Recipe not found" });
      }

      const userIngredients = await storage.getUserIngredients(userId);
      const userIngredientNames = userIngredients.map(ing => ing.name.toLowerCase());
      
      const missingIngredients = recipe.ingredients.filter((ing: any) => 
        !userIngredientNames.includes(ing.name.toLowerCase())
      );

      for (const ingredient of missingIngredients) {
        await storage.addToShoppingList({
          userId,
          ingredientName: ingredient.name,
          amount: ingredient.amount,
          unit: ingredient.unit,
          completed: false
        });
      }

      res.json({ success: true, addedCount: missingIngredients.length });
    } catch (error) {
      res.status(500).json({ error: "Failed to add missing ingredients to shopping list" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
