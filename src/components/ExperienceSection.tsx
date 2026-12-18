import {Clock, PencilLine, Quote} from 'lucide-react';
import {SAMPLE_TESTIMONIALS, type OpeningHourRow} from '../data/restaurantData';

interface ExperienceSectionProps {
  hours: OpeningHourRow[];
  onEditHours: () => void;
}

export function ExperienceSection({hours, onEditHours}: ExperienceSectionProps) {
  return (
    <section
      id="hours"
      className="border-t border-[#D4A853]/10 bg-[#120F0D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Clearly Labelled Sample Testimonials */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.2em] text-[#D4A853] uppercase">
              Sample Guest Impressions
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] text-balance sm:text-4xl">
              Dining Reflections (Sample Content)
            </h2>
            <p className="mt-2.5 text-sm text-[#A89E91]">
              Clearly labelled illustrative sample testimonials shown for layout preview—replace with
              verified guest quotes as your dining archive grows.
            </p>

            <div className="mt-8 space-y-5">
              {SAMPLE_TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="border border-[#D4A853]/15 bg-[#181310] p-6"
                >
                  <div className="flex items-start gap-3">
                    <Quote
                      className="mt-1 h-4 w-4 shrink-0 text-[#D4A853]/70"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm leading-relaxed text-[#DED5C8] sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <footer className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#A89E91]">
                        <span className="font-semibold text-[#E8C57B]">{item.guestName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.occasion}</span>
                      </footer>
                    </div>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Right: Editable Opening Hours */}
          <div className="lg:col-span-5">
            <div className="border border-[#D4A853]/25 bg-[#181310] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-[#D4A853]/15 pb-5">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] text-[#D4A853] uppercase">
                    When We Serve
                  </p>
                  <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#F5EFE6]">
                    Opening Hours
                  </h2>
                </div>
                <Clock className="mt-1 h-6 w-6 text-[#D4A853]" aria-hidden="true" />
              </div>

              <p className="mt-4 text-xs text-[#A89E91]">
                Sample schedule below. Restaurant management can customize these timings anytime.
              </p>

              <dl className="mt-6 divide-y divide-[#D4A853]/15">
                {hours.map((row) => (
                  <div
                    key={row.id}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <dt className="text-sm font-semibold text-[#F5EFE6]">{row.dayRange}</dt>
                      {row.note && <dd className="text-xs text-[#9E9486]">{row.note}</dd>}
                    </div>
                    <dd className="text-sm font-medium text-[#E8C57B] tabular-nums">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-[#D4A853]/15 pt-5">
                <button
                  type="button"
                  onClick={onEditHours}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 border border-[#D4A853]/35 bg-[#120F0D] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#E8C57B] uppercase transition-colors hover:border-[#D4A853] hover:bg-[#221B16] whitespace-nowrap"
                >
                  <PencilLine className="h-4 w-4" aria-hidden="true" />
                  <span>Edit Opening Hours</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
