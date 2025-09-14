import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function BlogSection() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-foreground mb-8">From The Blog</h2>

      <Card className="grid grid-cols-1 lg:grid-cols-2 gap-8 shadow-none border-none">
        <div className="relative">
          <img
            src="/clothing-rack-with-various-outfits-hanging.jpg"
            alt="Daily outfit combinations"
            className="w-full h-64 object-cover rounded-2xl"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            How to combine your daily outfit to looks fresh and cool.
          </h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Maybe you need to combine your outfit to look cool, fresh looking
            outfit everyday. Maybe what you need is to combine your clothes
            collections. Mix and match is the key.
          </p>
          <Button variant="outline" className="w-fit bg-transparent">
            READ MORE
          </Button>
        </div>
      </Card>
    </section>
  );
}
