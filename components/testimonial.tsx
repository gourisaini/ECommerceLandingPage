import { Card } from "@/components/ui/card";

export function Testimonial() {
  return (
    <section className="container mx-auto px-4 py-8">
      <Card className="relative lg:col-span-2 overflow-hidden rounded-3xl min-h-[500px] flex items-center">
        <img
          src="/testimonial.png"
          alt="Summer outfit model"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute left-0 z-10 flex flex-col justify-center items-start py-10 px-6 max-w-lg rounded-3xl m-6">
          <p className="text-sm text-neutral-300 mb-2">What people said</p>
          <h3 className="text-3xl sm:text-5xl text-white mb-4 leading-tight">
            Love the way they handle the order.
          </h3>
          <p className="text-neutral-300 mb-4 leading-relaxed text-sm">
            Very professional and friendly at the same time. They packed the
            order on schedule and the detail of their wrapping is top notch. One
            of my best experience for buying online items. Surely will come back
            for another purchase.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <img
              src="/testimonial.png"
              alt="Samantha William"
              className="w-10 h-10 rounded-full object-cover object-right sm:hidden"
            />

            <div>
              <p className="font-semibold text-white text-sm">
                Samantha William
              </p>
              <p className="text-xs text-neutral-300">Fashion Enthusiast</p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
