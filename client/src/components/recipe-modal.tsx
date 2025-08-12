import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Heart, Share, ShoppingCart, X } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Recipe } from "@shared/schema";

interface RecipeModalProps {
  recipe: Recipe;
  open: boolean;
  onClose: () => void;
}

export function RecipeModal({ recipe, open, onClose }: RecipeModalProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: recipeDetails } = useQuery({
    queryKey: ["/api/recipes", recipe.id],
    enabled: open,
  });

  const { data: favoriteStatus } = useQuery({
    queryKey: ["/api/favorites", recipe.id, "status"],
    enabled: open,
  });

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      if (favoriteStatus?.isFavorited) {
        return await apiRequest("DELETE", `/api/favorites/${recipe.id}`);
      } else {
        return await apiRequest("POST", "/api/favorites", { recipeId: recipe.id });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/favorites"] });
      queryClient.invalidateQueries({ queryKey: ["/api/favorites", recipe.id, "status"] });
      toast({
        title: favoriteStatus?.isFavorited ? "Removed from favorites" : "Added to favorites",
        description: favoriteStatus?.isFavorited 
          ? "Recipe removed from your favorites" 
          : "Recipe added to your favorites",
      });
    },
  });

  const addMissingMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", `/api/recipes/${recipe.id}/add-missing`);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-list"] });
      toast({
        title: "Added to shopping list",
        description: `${data.addedCount} missing ingredients added to your shopping list`,
      });
    },
  });

  const currentRecipe = recipeDetails || recipe;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="sticky top-0 bg-white border-b border-gray-200 pb-4">
          <DialogTitle className="text-2xl font-bold text-gray-900">
            {currentRecipe.title}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          {/* Recipe Info */}
          <div>
            <img
              src={currentRecipe.imageUrl || "https://images.unsplash.com/photo-1512058564366-18510be2db19"}
              alt={currentRecipe.title}
              className="w-full h-64 object-cover rounded-xl mb-6"
            />

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Clock className="text-primary text-xl mb-2 mx-auto" />
                <p className="font-medium">{currentRecipe.cookTime} mins</p>
                <p className="text-sm text-gray-600">Cook Time</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Users className="text-primary text-xl mb-2 mx-auto" />
                <p className="font-medium">{currentRecipe.servings} servings</p>
                <p className="text-sm text-gray-600">Servings</p>
              </div>
            </div>

            {/* Ingredients */}
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Ingredients</h3>
            <div className="space-y-2 mb-6">
              {currentRecipe.ingredients.map((ingredient: any, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 border border-gray-200 rounded-lg"
                >
                  <span className="text-gray-700">
                    {ingredient.amount} {ingredient.unit} {ingredient.name}
                  </span>
                  <Badge
                    className={`text-xs ${
                      ingredient.available
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {ingredient.available ? "Have" : "Need"}
                  </Badge>
                </div>
              ))}
            </div>

            <Button
              className="w-full border-secondary text-secondary hover:bg-secondary hover:text-white"
              variant="outline"
              onClick={() => addMissingMutation.mutate()}
              disabled={addMissingMutation.isPending}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add Missing to Shopping List
            </Button>
          </div>

          {/* Instructions */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Instructions</h3>
            <div className="space-y-4 mb-8">
              {currentRecipe.instructions.map((step: string, index: number) => (
                <div key={index} className="flex">
                  <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium mr-4">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-gray-700">{step}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recipe Actions */}
            <div className="space-y-3 mb-6">
              <Button
                className="w-full bg-primary text-white hover:bg-primary/90"
                onClick={() => toggleFavoriteMutation.mutate()}
                disabled={toggleFavoriteMutation.isPending}
              >
                <Heart className={`mr-2 h-4 w-4 ${favoriteStatus?.isFavorited ? 'fill-current' : ''}`} />
                {favoriteStatus?.isFavorited ? "Remove from Favorites" : "Save to Favorites"}
              </Button>
              <Button variant="outline" className="w-full">
                <Share className="mr-2 h-4 w-4" />
                Share Recipe
              </Button>
            </div>

            {/* Nutrition Info */}
            {currentRecipe.nutrition && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Nutrition (per serving)</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  <div>Calories: {currentRecipe.nutrition.calories}</div>
                  <div>Protein: {currentRecipe.nutrition.protein}g</div>
                  <div>Carbs: {currentRecipe.nutrition.carbs}g</div>
                  <div>Fat: {currentRecipe.nutrition.fat}g</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
