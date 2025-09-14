"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

export function CasualInspirations() {
  return (
    <section className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <h2 className="text-3xl sm:text-6xl font-normal mb-3">
            Casual Inspirations
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-5">
            Our favorite combinations for casual outfit that can inspire you to
            apply on your daily activity.
          </p>
          <Button className="rounded-full px-6 py-3 bg-white text-black border hover:bg-black hover:text-white text-base font-medium w-fit shadow">
            BROWSE INSPIRATIONS
          </Button>
        </div>
        <Card className="relative overflow-hidden rounded-3xl min-h-[180px] flex items-end hidden md:flex">
          <img
            src="/Home4.png"
            alt="Say it with Shirt"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 z-10 p-4 flex items-center justify-between w-full">
            <p className="text-white text-4xl flex-wrap">
              Say it <br /> with Shirt
            </p>
            <button type="button" className="flex items-right">
              <ArrowUpRight className="text-white w-5 h-5 w-full" />
            </button>
          </div>
        </Card>
        <Card className="relative overflow-hidden rounded-3xl min-h-[180px] flex items-end hidden md:flex">
          <img
            src="/Home5.png"
            alt="Funky never get old"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 z-10 p-4 flex items-center justify-between w-full">
            <p className="text-white text-4xl flex-wrap">
              Funky never <br /> get old
            </p>
            <button type="button" className="flex items-right">
              <ArrowUpRight className="text-white w-5 h-5 w-full" />
            </button>
          </div>
        </Card>
      </div>
    </section>
  );
}
