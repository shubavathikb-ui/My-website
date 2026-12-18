import {ArrowUpRight} from 'lucide-react';
import {SPECIAL_DISHES, type MenuCategory} from '../data/restaurantData';
import {FoodImage} from './FoodImage';

interface SpecialDishesSectionProps {
  onSelectCategory: (cat: MenuCategory) => void;
}

export function SpecialDishesSection({onSelectCategory}: SpecialDishesSectionProps) {
  return (
    <section id="specials" className="border-t border-[#D4A853]/10 bg-[#14100E] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4A853] uppercase">
            Chef&apos;s Signature Highlights
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] text-balance sm:text-4xl lg:text-5xl">
            Special Dishes
          </h2>
          <p className="mt-3 text-base text-[#B8AFA2]">
            Signature recipes defining the Malhotri Suupra table—prepared to order with saffron,
            live charcoal, and high-flame wok aromatics.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {SPECIAL_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="group overflow-hidden border border-[#D4A853]/20 bg-[#1B1612] transition-colors duration-200 hover:border-[#D4A853]/50"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F0C0A]">
                <FoodImage
                  src={dish.image}
                  title={dish.name}
                  alt={`${dish.name} — Signature Dish at Malhotri Suupra`}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium tracking-[0.16em] text-[#D4A853] uppercase">
                    {dish.category}
                  </span>
                  <span className="font-sans text-lg font-semibold text-[#E8C57B] tabular-nums">
                    ₹{dish.price}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                  {dish.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#C4BBB0] sm:text-base">
                  {dish.description}
                </p>

                <div className="mt-6 border-t border-[#D4A853]/15 pt-5">
                  <a
                    href="#menu"
                    onClick={() => onSelectCategory(dish.category)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D4A853] uppercase transition-colors hover:text-[#E8C57B] whitespace-nowrap"
                  >
                    <span>Explore {dish.category}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
