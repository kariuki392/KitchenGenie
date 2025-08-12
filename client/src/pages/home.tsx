import { Header } from "@/components/header";
import { IngredientPanel } from "@/components/ingredient-panel";
import { RecipeFilters } from "@/components/recipe-filters";
import { RecipeCard } from "@/components/recipe-card";
import { RecipeModal } from "@/components/recipe-modal";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import type { Recipe } from "@shared/schema";

export default function Home() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [filters, setFilters] = useState({
    cuisine: "All",
    time: "Any",
    diet: "Any"
  });

  const { data: recipes = [], isLoading } = useQuery({
    queryKey: ["/api/recipes", filters],
    enabled: true,
  });

  const filteredRecipes = recipes;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Ingredients */}
          <div className="lg:col-span-1">
            <IngredientPanel />
          </div>

          {/* Right Panel - Recipes */}
          <div className="lg:col-span-2">
            <RecipeFilters filters={filters} onFiltersChange={setFilters} />
            
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900">Recommended Recipes</h2>
              
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                      <div className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredRecipes.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                  <p className="text-gray-500">No recipes found. Try adjusting your filters or adding more ingredients to your kitchen.</p>
                </div>
              ) : (
                filteredRecipes.map((recipe: any) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    onViewRecipe={() => setSelectedRecipe(recipe)}
                  />
                ))
              )}

              {filteredRecipes.length > 0 && (
                <div className="text-center mt-8">
                  <Button variant="outline" className="px-6 py-3">
                    <Plus className="mr-2 h-4 w-4" />
                    Load More Recipes
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          open={!!selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
}
