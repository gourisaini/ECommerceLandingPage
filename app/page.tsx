"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/hero-section";
import { CasualInspirations } from "@/components/casual-inspirations";
import { TrendingProducts } from "@/components/trending-products";
import { Testimonial } from "@/components/testimonial";
import { BlogSection } from "@/components/blog-section";
import { Footer } from "@/components/layout/footer";
import { ColorFilters } from "@/components/color-filters";
import { ContactForm } from "@/components/contact-form";

interface Category {
  id: number;
  name: string;
  image: string;
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/categories`
      );
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategorySelect = (categoryId: number | null) => {
    setSelectedCategory(categoryId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        categories={categories}
        onSearch={handleSearch}
        onCategorySelect={handleCategorySelect}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
      />
      <main className="p-0 md:p-5">
        <HeroSection />
        <CasualInspirations />
        <TrendingProducts
          categories={categories}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onCategorySelect={handleCategorySelect}
        />
        <ColorFilters />
        <Testimonial />
        <BlogSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
