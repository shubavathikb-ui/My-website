import {RESTAURANT_IMAGES, RESTAURANT_INFO} from '../data/restaurantData';
import {FoodImage} from './FoodImage';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-[#D4A853]/10 bg-[#120F0D] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden border border-[#D4A853]/20 bg-[#1A1512]">
              <FoodImage
                src={RESTAURANT_IMAGES.chefCraft}
                title="Malhotri Suupra Kitchen Craft"
                alt="Chef finishing an aromatic copper handi curry at Malhotri Suupra"
                className="h-full w-full object-cover object-center lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/70 via-transparent to-transparent"
              />
              <div className="absolute right-0 bottom-0 left-0 border-t border-[#D4A853]/20 bg-[#0B0A09]/85 px-6 py-4 backdrop-blur-sm">
                <p className="text-xs tracking-[0.16em] text-[#D4A853] uppercase">
                  Proprietor &amp; Host
                </p>
                <p className="mt-0.5 font-display text-2xl font-semibold text-[#F5EFE6]">
                  {RESTAURANT_INFO.owner}
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4A853] uppercase">
              About Malhotri Suupra
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#F5EFE6] text-balance sm:text-4xl lg:text-5xl">
              Crafted for Delicious Food, Warmth, and Memorable Gatherings
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#CFC6B8]">
              <p>
                At <strong className="font-semibold text-[#F5EFE6]">{RESTAURANT_INFO.name}</strong>
                , every meal begins with thoughtful hospitality and unhurried kitchen craft. Guided
                by owner <strong className="font-semibold text-[#F5EFE6]">{RESTAURANT_INFO.owner}</strong>
                , our dining room in Lucknow was created as a welcoming haven where families,
                friends, and colleagues can gather around the table over deeply comforting flavours.
              </p>
              <p>
                From slow-sealed copper handi biryanis and live-charcoal starters to crisp,
                aromatic Chinese wok creations and delicate saffron desserts, our kitchen pairs
                fresh regional ingredients with disciplined technique to deliver memorable dining
                experiences on every visit.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D4A853]/20 pt-8 sm:grid-cols-3">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#E8C57B]">
                  Delicious Food
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B8AFA2]">
                  Whole-ground spices, fresh produce, and slow-simmered sauces prepared daily.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#E8C57B]">
                  Welcoming Atmosphere
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B8AFA2]">
                  Warm candlelight, walnut textures, and attentive, unhurried table service.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#E8C57B]">
                  Memorable Dining
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B8AFA2]">
                  Designed equally for intimate dinners, weekend celebrations, and family feasts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
