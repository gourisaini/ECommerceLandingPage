import { Button } from "@/components/ui/button";

const colors = [
  { name: "RED PASTEL", color: "bg-red-300" },
  { name: "LIME GREEN", color: "bg-lime-400" },
  { name: "NAVY BLUE", color: "bg-blue-900" },
  { name: "CLEAN WHITE", color: "bg-white border" },
  { name: "BLUE SKY", color: "bg-blue-400" },
  { name: "PURPLE", color: "bg-purple-500" },
  { name: "PINK", color: "bg-pink-400" },
  { name: "YELLOW", color: "bg-yellow-400" },
  { name: "DARK GREEN", color: "bg-green-800" },
];

export function ColorFilters() {
  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-center ">
        {/* Left column */}
        <h2 className="text-4xl md:text-5xl font-normal text-foreground leading-tight">
          Explore <br /> by Colors
        </h2>

        {/* Right column */}
        <div className="md:col-span-3 flex flex-wrap gap-3">
          {colors.map((colorItem) => (
            <Button
              key={colorItem.name}
              variant="outline"
              className="flex items-center gap-3 rounded-full px-4 py-2 h-auto bg-transparent"
            >
              <div className={`w-4 h-4 rounded-full ${colorItem.color}`} />
              <span className="text-sm font-medium">{colorItem.name}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
