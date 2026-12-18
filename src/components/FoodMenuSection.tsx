import {useMemo, useState} from 'react';
import {Coffee, PencilLine, Search, Sparkles, UtensilsCrossed} from 'lucide-react';
import {MENU_CATEGORIES, type MenuCategory, type MenuItem} from '../data/restaurantData';
import {FoodImage} from './FoodImage';

interface FoodMenuSectionProps {
  items: MenuItem[];
  activeCategory: MenuCategory | 'All';
  onCategoryChange: (cat: MenuCategory | 'All') => void;
  onOpenEditor: () => void;
}

export function FoodMenuSection({
  items,
  activeCategory,
  onCategoryChange,
  onOpenEditor,
}: FoodMenuSectionProps) {
  const [dietaryFilter, setDietaryFilter] = useState<'All' | 'Vegetarian' | 'Non-Vegetarian'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (dietaryFilter !== 'All' && item.dietary !== dietaryFilter) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, activeCategory, dietaryFilter, searchQuery]);

  const categoriesWithCounts = useMemo(() => {
    const counts: Record<string, number> = {All: items.length};
    for (const cat of MENU_CATEGORIES) {
      counts[cat] = items.filter((item) => item.category === cat).length;
    }
    return counts;
  }, [items]);

  return (
    <section id="menu" className="border-t border-[#D4A853]/10 bg-[#0B0A09] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D4A853]/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4A853] uppercase">
              Curated Kitchen Offerings
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] text-balance sm:text-4xl lg:text-5xl">
              Our Food Menu
            </h2>
            <p className="mt-3 text-base text-[#B8AFA2]">
              Explore six signature culinary sections—from charcoal starters and Lucknowi specialities
              to wok-crafted Chinese cuisine, refreshing beverages, and traditional desserts.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex min-h-[44px] items-center gap-2 self-start border border-[#D4A853]/35 bg-[#181310] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#E8C57B] uppercase transition-colors hover:border-[#D4A853] hover:bg-[#221B16] focus-visible:outline-2 focus-visible:outline-[#D4A853] whitespace-nowrap shrink-0 md:self-auto"
          >
            <PencilLine className="h-4 w-4" aria-hidden="true" />
            <span>Owner Menu &amp; Price Editor</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'All'}
              onClick={() => onCategoryChange('All')}
              className={`min-h-[40px] px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === 'All'
                  ? 'bg-[#D4A853] text-[#0B0A09]'
                  : 'border border-[#D4A853]/20 bg-[#15110E] text-[#CFC6B8] hover:border-[#D4A853]/50 hover:text-[#F5EFE6]'
              }`}
            >
              All ({categoriesWithCounts.All})
            </button>

            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => onCategoryChange(category)}
                className={`min-h-[40px] px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-[#D4A853] text-[#0B0A09]'
                    : 'border border-[#D4A853]/20 bg-[#15110E] text-[#CFC6B8] hover:border-[#D4A853]/50 hover:text-[#F5EFE6]'
                }`}
              >
                {category} ({categoriesWithCounts[category] ?? 0})
              </button>
            ))}
          </div>
        </div>

        {/* Search & Dietary Toolbar */}
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9F9588]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes or ingredients..."
              aria-label="Search dishes"
              className="min-h-[44px] w-full border border-[#D4A853]/20 bg-[#15110E] py-2.5 pr-4 pl-10 text-sm text-[#F5EFE6] placeholder-[#8E8477] transition-colors focus:border-[#D4A853] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2" role="group" aria-label="Dietary Filter">
            {(['All', 'Vegetarian', 'Non-Vegetarian'] as const).map((diet) => (
              <button
                key={diet}
                type="button"
                onClick={() => setDietaryFilter(diet)}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  dietaryFilter === diet
                    ? 'border border-[#D4A853] bg-[#241C16] text-[#E8C57B]'
                    : 'border border-[#D4A853]/15 bg-[#120F0D] text-[#A89E91] hover:text-[#F5EFE6]'
                }`}
              >
                {diet}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 border border-[#D4A853]/20 bg-[#14100E] px-6 py-14 text-center">
            <UtensilsCrossed className="mx-auto h-7 w-7 text-[#D4A853]/70" aria-hidden="true" />
            <p className="mt-3 font-display text-2xl font-semibold text-[#F5EFE6]">
              No matching dishes found
            </p>
            <p className="mt-1 text-sm text-[#B8AFA2]">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                setDietaryFilter('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center bg-[#D4A853] px-5 py-2 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase hover:bg-[#E5BD6F]"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden border border-[#D4A853]/15 bg-[#15110E] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4A853]/40"
              >
                {/* Dish Photography or Bespoke Beverage Frame */}
                {item.image ? (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#1D1713]">
                    <FoodImage
                      src={item.image}
                      title={item.name}
                      alt={`${item.name} — ${item.category} at Malhotri Suupra`}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border-b border-[#D4A853]/15 bg-gradient-to-br from-[#231B15] via-[#17120E] to-[#0E0B09] p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center border border-[#D4A853]/35 bg-[#0B0A09]/60 text-[#D4A853]">
                      <Coffee className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-4 font-display text-xl font-semibold text-[#F5EFE6]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs tracking-[0.16em] text-[#D4A853] uppercase">
                      House Beverage Craft
                    </p>
                  </div>
                )}

                {/* Card Details */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Unboxed quiet metadata row */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A89E91]">
                    <span className="text-[#D4A853]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.dietary}</span>
                    {item.isSignature && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#E8C57B]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          <span>Chef&apos;s Pick</span>
                        </span>
                      </>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-semibold leading-snug text-[#F5EFE6]">
                      {item.name}
                    </h3>
                    <span className="font-sans text-base font-semibold text-[#E8C57B] tabular-nums whitespace-nowrap shrink-0">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#B8AFA2]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
