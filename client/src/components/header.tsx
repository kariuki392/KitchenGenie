import { Utensils, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Utensils className="text-primary text-2xl mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">CookSmart</h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-primary font-medium">My Kitchen</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Recipes</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Favorites</a>
            <a href="#" className="text-gray-600 hover:text-gray-900">Shopping List</a>
          </nav>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
