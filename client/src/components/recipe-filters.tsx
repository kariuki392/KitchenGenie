import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

interface RecipeFiltersProps {
  filters: {
    cuisine: string;
    time: string;
    diet: string;
  };
  onFiltersChange: (filters: any) => void;
}

export function RecipeFilters({ filters, onFiltersChange }: RecipeFiltersProps) {
  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Cuisine:</label>
            <Select
              value={filters.cuisine}
              onValueChange={(value) => onFiltersChange({ ...filters, cuisine: value })}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Italian">Italian</SelectItem>
                <SelectItem value="Asian">Asian</SelectItem>
                <SelectItem value="Mexican">Mexican</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Time:</label>
            <Select
              value={filters.time}
              onValueChange={(value) => onFiltersChange({ ...filters, time: value })}
            >
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Any">Any</SelectItem>
                <SelectItem value="Under 30 min">Under 30 min</SelectItem>
                <SelectItem value="30-60 min">30-60 min</SelectItem>
                <SelectItem value="1+ hours">1+ hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium text-gray-700">Diet:</label>
            <Select
              value={filters.diet}
              onValueChange={(value) => onFiltersChange({ ...filters, diet: value })}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Any">Any</SelectItem>
                <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                <SelectItem value="Vegan">Vegan</SelectItem>
                <SelectItem value="Gluten-Free">Gluten-Free</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
