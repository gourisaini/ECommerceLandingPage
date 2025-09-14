"use client";

import {
  Search,
  Heart,
  User,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

interface Category {
  id: number;
  name: string;
  image: string;
}

interface HeaderProps {
  categories: Category[];
  onSearch: (query: string) => void;
  onCategorySelect: (categoryId: number | null) => void;
  searchQuery: string;
  selectedCategory: number | null;
}

export function Header({
  categories,
  onSearch,
  onCategorySelect,
  searchQuery,
  selectedCategory,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleCategorySelect = (categoryId: number | null) => {
    onCategorySelect(categoryId);
    setIsMenuOpen(false);
    scrollToSection("products");
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="border-b bg-background sticky top-0 z-50 px-0 md:px-5 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top row - hidden on mobile */}
        <div className="hidden md:flex items-center justify-between h-12 text-sm">
          <div className="flex items-center gap-6">
            <span className="text-muted-foreground">English</span>
            <span className="text-muted-foreground">Dollar</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground">
              Tracking Package
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              FAQ
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground">
              About Us
            </a>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-muted-foreground hover:text-foreground"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo and mobile menu */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
            <div className="text-xl md:text-2xl font-bold">ECOMMERCE</div>
          </div>

          {/* Desktop search and navigation */}
          <div className="hidden md:flex items-center gap-6 flex-1 max-w-2xl mx-8">
            <div className="relative flex-1">
              <Input
                placeholder="Search products..."
                className="w-full pr-10"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>

            {/* <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 bg-transparent"
                >
                  {selectedCategory
                    ? categories.find((c) => c.id === selectedCategory)?.name ||
                      "Category"
                    : "All Categories"}
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => handleCategorySelect(null)}>
                  All Categories
                </DropdownMenuItem>
                {categories.map((category) => (
                  <DropdownMenuItem
                    key={category.id}
                    onClick={() => handleCategorySelect(category.id)}
                  >
                    {category.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu> */}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center space-x-2 cursor-pointer hover:text-gray-600 border px-3 py-2 rounded-md">
                  <span className="text-sm">
                    {selectedCategory
                      ? categories.find((c) => c.id === selectedCategory)
                          ?.name || "Category"
                      : "All Categories"}
                  </span>

                  <ChevronDown className="h-4 w-4" />
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="start" className="w-48">
                <DropdownMenuItem onClick={() => handleCategorySelect(null)}>
                  All Categories
                </DropdownMenuItem>
                {categories.map((category) => (
                  <DropdownMenuItem
                    key={category.id}
                    onClick={() => handleCategorySelect(category.id)}
                  >
                    {category.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Desktop navigation links */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => scrollToSection("home")}
              className="text-sm hover:text-primary cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="text-sm hover:text-primary cursor-pointer"
            >
              Categories
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm hover:text-primary cursor-pointer"
            >
              Contact
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile search - shown when menu is open */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="relative mb-4">
              <Input
                placeholder="Search products..."
                className="w-full pr-10"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>

            <div className="space-y-2">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left py-2 hover:text-primary"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("products")}
                className="block w-full text-left py-2 hover:text-primary"
              >
                Categories
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left py-2 hover:text-primary"
              >
                Contact
              </button>

              <div className="pt-2 border-t">
                <p className="text-sm font-medium mb-2">Categories:</p>
                <button
                  onClick={() => handleCategorySelect(null)}
                  className="block w-full text-left py-1 text-sm hover:text-primary"
                >
                  All Categories
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategorySelect(category.id)}
                    className="block w-full text-left py-1 text-sm hover:text-primary"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
