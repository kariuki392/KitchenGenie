import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Clock, Users, Signal, Star, Heart, Plus, CheckCircle, AlertCircle } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Recipe } from "@shared/schema";

interface RecipeCardProps {
  recipe: Recipe & { compatibility?: number; missingIngredients?: number };
  onViewRecipe: () => void;
}

export function RecipeCard({ recipe, onViewRecipe }: RecipeCardProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: favoriteStatus } = useQuery({
    queryKey: ["/api/favorites", recipe.id, "status"],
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

  const compatibility = recipe.compatibility || 0;
  const getCompatibilityColor = () => {
    if (compatibility >= 80) return "bg-success/10 text-success border-success/20";
    if (compatibility >= 60) return "bg-warning/10 text-warning border-warning/20";
    return "bg-gray-100 text-gray-600 border-gray-200";
  };

  const getCompatibilityIcon = () => {
    if (compatibility >= 80) return <CheckCircle className="mr-1 h-3 w-3" />;
    return <AlertCircle className="mr-1 h-3 w-3" />;
  };

  return (
    <Card className="overflow-hidden">
      <div className="md:flex">
        <div className="md:w-1/3">
          <img
            src={recipe.imageUrl || "https://images.unsplash.com/photo-1512058564366-18510be2db19"}
            alt={recipe.title}
            className="w-full h-48 md:h-full object-cover"
          />
        </div>
        <div className="p-6 md:w-2/3">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold text-gray-900">{recipe.title}</h3>
            <div className="flex items-center space-x-2">
              <Badge className={`text-xs font-medium ${getCompatibilityColor()}`}>
                {getCompatibilityIcon()}
                {compatibility}% Match
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                className="h-auto p-1"
                onClick={() => toggleFavoriteMutation.mutate()}
                disabled={toggleFavoriteMutation.isPending}
              >
                <Heart className={`h-5 w-5 ${favoriteStatus?.isFavorited ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
            <span className="flex items-center">
              <Clock className="mr-1 h-4 w-4" />
              {recipe.cookTime} mins
            </span>
            <span className="flex items-center">
              <Users className="mr-1 h-4 w-4" />
              {recipe.servings} servings
            </span>
            <span className="flex items-center">
              <Signal className="mr-1 h-4 w-4" />
              {recipe.difficulty}
            </span>
            <div className="flex items-center">
              <Star className="text-warning mr-1 h-4 w-4" />
              <span>{recipe.rating || 4}.0</span>
            </div>
          </div>

          <p className="text-gray-600 text-sm mb-3">{recipe.description}</p>

          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Ingredients:</h4>
            <div className="flex flex-wrap gap-1">
              {recipe.ingredients.slice(0, 4).map((ingredient: any, index: number) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="text-xs bg-success/10 text-success"
                >
                  {ingredient.name}
                </Badge>
              ))}
              {recipe.ingredients.length > 4 && (
                <Badge variant="secondary" className="text-xs">
                  +{recipe.ingredients.length - 4} more
                </Badge>
              )}
            </div>
            {recipe.missingIngredients && recipe.missingIngredients > 0 && (
              <p className="text-xs text-gray-500 mt-1">
                Missing {recipe.missingIngredients} ingredients • Add to shopping list
              </p>
            )}
          </div>

          <div className="flex space-x-3">
            <Button
              onClick={onViewRecipe}
              className="flex-1 bg-primary text-white hover:bg-primary/90"
            >
              View Recipe
            </Button>
            <Button
              variant="outline"
              onClick={() => addMissingMutation.mutate()}
              disabled={addMissingMutation.isPending}
            >
              <Plus className="mr-1 h-4 w-4" />
              Add to List
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
