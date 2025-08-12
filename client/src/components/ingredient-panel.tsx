import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Refrigerator, Plus, X, ShoppingCart, Carrot, Drumstick, Wheat, Milk, Check, Share } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Ingredient, ShoppingListItem } from "@shared/schema";

export function IngredientPanel() {
  const [newIngredient, setNewIngredient] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: userIngredients = [] } = useQuery<Ingredient[]>({
    queryKey: ["/api/user-ingredients"],
  });

  const { data: shoppingList = [] } = useQuery<ShoppingListItem[]>({
    queryKey: ["/api/shopping-list"],
  });

  const addIngredientMutation = useMutation({
    mutationFn: async (ingredientName: string) => {
      return await apiRequest("POST", "/api/user-ingredients", { ingredientName });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-ingredients"] });
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
      setNewIngredient("");
      toast({
        title: "Ingredient added",
        description: "Ingredient has been added to your kitchen",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add ingredient",
        variant: "destructive",
      });
    },
  });

  const removeIngredientMutation = useMutation({
    mutationFn: async (ingredientId: string) => {
      return await apiRequest("DELETE", `/api/user-ingredients/${ingredientId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-ingredients"] });
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
      toast({
        title: "Ingredient removed",
        description: "Ingredient has been removed from your kitchen",
      });
    },
  });

  const updateShoppingItemMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: string; completed: boolean }) => {
      return await apiRequest("PATCH", `/api/shopping-list/${id}`, { completed });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/shopping-list"] });
    },
  });

  const handleAddIngredient = () => {
    if (newIngredient.trim()) {
      addIngredientMutation.mutate(newIngredient.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddIngredient();
    }
  };

  const toggleShoppingItem = (item: ShoppingListItem) => {
    updateShoppingItemMutation.mutate({
      id: item.id,
      completed: !item.completed
    });
  };

  return (
    <>
      {/* My Kitchen */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Refrigerator className="text-primary mr-2 h-5 w-5" />
            My Kitchen
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Ingredient Input */}
          <div className="relative">
            <Input
              type="text"
              placeholder="Add ingredients (e.g., chicken, tomatoes)"
              value={newIngredient}
              onChange={(e) => setNewIngredient(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pr-12"
            />
            <Button
              size="sm"
              className="absolute right-2 top-2 h-7 w-7 p-0"
              onClick={handleAddIngredient}
              disabled={addIngredientMutation.isPending}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Current Ingredients */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Current Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {userIngredients.map((ingredient) => (
                <Badge
                  key={ingredient.id}
                  variant="secondary"
                  className="bg-primary/10 text-primary border border-primary/20 px-3 py-1"
                >
                  {ingredient.name}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 h-auto p-0 text-primary/70 hover:text-destructive"
                    onClick={() => removeIngredientMutation.mutate(ingredient.id)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
              {userIngredients.length === 0 && (
                <p className="text-sm text-gray-500">No ingredients added yet. Start by adding some ingredients above!</p>
              )}
            </div>
          </div>

          {/* Quick Add Categories */}
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Add</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex items-center justify-center h-10 bg-gray-50 hover:bg-gray-100"
              >
                <Carrot className="text-secondary mr-2 h-4 w-4" />
                <span className="text-sm">Vegetables</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center justify-center h-10 bg-gray-50 hover:bg-gray-100"
              >
                <Drumstick className="text-secondary mr-2 h-4 w-4" />
                <span className="text-sm">Proteins</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center justify-center h-10 bg-gray-50 hover:bg-gray-100"
              >
                <Wheat className="text-secondary mr-2 h-4 w-4" />
                <span className="text-sm">Grains</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center justify-center h-10 bg-gray-50 hover:bg-gray-100"
              >
                <Milk className="text-secondary mr-2 h-4 w-4" />
                <span className="text-sm">Dairy</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shopping List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <ShoppingCart className="text-secondary mr-2 h-5 w-5" />
            Shopping List
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            {shoppingList.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
              >
                <span className={`text-sm ${item.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                  {item.ingredientName}
                  {item.amount && item.unit && ` (${item.amount} ${item.unit})`}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-1 text-success hover:text-success/70"
                  onClick={() => toggleShoppingItem(item)}
                >
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            ))}
            {shoppingList.length === 0 && (
              <p className="text-sm text-gray-500">Your shopping list is empty. Add missing ingredients from recipes!</p>
            )}
          </div>
          <Button className="w-full bg-secondary hover:bg-secondary/90 text-white">
            <Share className="mr-2 h-4 w-4" />
            Share List
          </Button>
        </CardContent>
      </Card>
    </>
  );
}
