"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function HeroSection() {
  const scrollToProducts = () => {
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main hero card */}
        <Card className="relative lg:col-span-2 overflow-hidden rounded-3xl min-h-[800px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[800px] flex items-center">
          <img
            src="/Home1.png"
            alt="Summer outfit model"
            className="absolute inset-0 h-full w-full object-cover object-center md:object-left  md:h-full"
          />
          <div className="absolute left-0 z-10 flex flex-col justify-center items-start py-10 px-6 max-w-sm rounded-3xl m-6">
            <h1 className="text-white text-4xl sm:text-6xl md:text-7xl font-normal mb-4 leading-tight">
              Color of Summer Outfit
            </h1>
            <p className="text-white text-base sm:text-lg md:text-xl mb-8">
              100+ Collections for your outfit inspirations in this summer
            </p>
            <Button
              onClick={scrollToProducts}
              className="rounded-full px-6 py-3 bg-black text-white hover:bg-black/80 text-lg font-medium shadow-lg"
            >
              VIEW COLLECTIONS
            </Button>
          </div>
        </Card>

        {/* Side cards */}
        <div className="flex md:flex-col gap-6 h-full">
          {/* Outdoor Active Card */}
          <Card className="relative overflow-hidden rounded-3xl flex-1 min-h-[200px] sm:min-h-[200px] md:min-h-[300px] h-full flex items-center">
            <img
              src="/Home2.png"
              alt="Outdoor Active"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute left-0 z-10 flex flex-col justify-center items-start px-6 max-w-xs rounded-3xl m-6">
              <h3 className="text-black text-3xl sm:text-5xl font-normal mb-3 leading-tight">
                Outdoor Active
              </h3>
            </div>
          </Card>
          {/* Casual Comfort Card */}
          <Card className="relative overflow-hidden rounded-3xl flex-1 min-h-[200px] sm:min-h-[200px] md:min-h-[300px] h-full flex items-center">
            <img
              src="/Home3.png"
              alt="Casual Comfort"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute left-0 z-10 flex flex-col justify-center items-start px-6 max-w-xs rounded-3xl m-6">
              <h3 className="text-black text-3xl sm:text-5xl font-normal mb-3 leading-tight">
                Casual Comfort
              </h3>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
