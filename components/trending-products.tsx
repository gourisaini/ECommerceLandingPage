import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

interface Category {
  id: number;
  name: string;
  image: string;
}

export function TrendingProducts({
  categories,
  searchQuery,
  selectedCategory,
  onCategorySelect,
}: {
  categories: Category[];
  searchQuery: string;
  selectedCategory: number | null;
  onCategorySelect: (id: number) => void;
}) {
  const [products, setProducts] = useState<any[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);

  // Fetch products
  useEffect(() => {
    setProductsLoading(true);
    let url = process.env.NEXT_PUBLIC_API_URL + "/products?limit=12";
    if (selectedCategory) {
      url += `&categoryId=${selectedCategory}`;
    }
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        // Filter by search query
        if (searchQuery) {
          data = data.filter(
            (product: any) =>
              product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              product.description
                .toLowerCase()
                .includes(searchQuery.toLowerCase())
          );
        }
        setProducts(data);
        setProductsLoading(false);
      });
  }, [selectedCategory, searchQuery]);

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-normal text-foreground">
          Trending
        </h2>
        <div className="w-full">
          {categories.length > 0 && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,auto))] gap-2 w-full">
              {categories.slice(0, 5).map((category: any) => (
                <Button
                  key={category.id}
                  variant={
                    selectedCategory === category.id ? "default" : "outline"
                  }
                  size="sm"
                  className="inline-flex rounded-full font-normal text-sm px-4 py-2 whitespace-normal break-words text-center overflow-hidden text-ellipsis"
                  onClick={() => onCategorySelect(category.id)}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
      {productsLoading ? (
        <div className="text-center py-10 text-muted-foreground">
          Loading products...
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-10 text-muted-foreground">
          {searchQuery
            ? `No "${searchQuery}" products found in ${
                categories.find((c) => c.id === selectedCategory)?.name ||
                "All Categories"
              }.`
            : `No products found in ${
                categories.find((c) => c.id === selectedCategory)?.name ||
                "All Categories"
              }.`}
        </div>
      ) : (
        <div
          id="products"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {products.map((product: any, idx: number) => (
            <Card
              key={product.id}
              className={`group relative overflow-hidden rounded-2xl border-0 bg-white p-2 border-none shadow-none hover:shadow-lg transition-shadow duration-300 cursor-pointer`}
              style={{ minHeight: "340px" }}
            >
              <div className="relative">
                <img
                  src={product.images?.[0] || "/placeholder.png"}
                  alt={product.title}
                  className={`w-full object-cover rounded-xl mb-2 h-72`}
                />
                <button className="absolute top-2 right-2 bg-white/80 rounded-full p-2 shadow">
                  <Heart className="w-5 h-5 text-red-500" />
                </button>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {product.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  ${product.price}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
