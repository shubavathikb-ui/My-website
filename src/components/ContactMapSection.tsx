import {type ComponentProps, useCallback, useEffect, useRef, useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  User,
} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

type MarkerAnchor = ComponentProps<typeof InfoWindow>['anchor'];

function useAdvancedMarkerRef() {
  const [marker, setMarker] = useState<MarkerAnchor>(null);
  const refCallback = useCallback((m: MarkerAnchor) => {
    setMarker(m);
  }, []);
  return [refCallback, marker] as const;
}

interface ResolvedLocation {
  position: {lat: number; lng: number};
  resolvedLabel: string;
  isExactAddress: boolean;
}

function RestaurantMapInner() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [locationData, setLocationData] = useState<ResolvedLocation | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lastFetchedQueryRef = useRef<string | null>(null);
  const inFlightRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    if (!placesLib) return;
    const queryKey = RESTAURANT_INFO.address;
    if (lastFetchedQueryRef.current === queryKey || inFlightRef.current) return;

    let cancelled = false;

    const runLookup = async () => {
      try {
        const primaryResponse = await placesLib.Place.searchByText({
          textQuery: RESTAURANT_INFO.address,
          fields: ['displayName', 'location', 'formattedAddress'],
          language: 'en',
          region: 'in',
          maxResultCount: 1,
        });

        let matchedPlace = primaryResponse.places?.[0];
        let isExactAddress = Boolean(matchedPlace?.location);

        if (!matchedPlace?.location) {
          const fallbackResponse = await placesLib.Place.searchByText({
            textQuery: 'Lucknow, Uttar Pradesh, India',
            fields: ['displayName', 'location', 'formattedAddress'],
            language: 'en',
            region: 'in',
            maxResultCount: 1,
          });
          matchedPlace = fallbackResponse.places?.[0];
          isExactAddress = false;
        }

        if (cancelled) return;
        lastFetchedQueryRef.current = queryKey;

        if (matchedPlace?.location) {
          const lat =
            typeof matchedPlace.location.lat === 'function'
              ? matchedPlace.location.lat()
              : Number(matchedPlace.location.lat);
          const lng =
            typeof matchedPlace.location.lng === 'function'
              ? matchedPlace.location.lng()
              : Number(matchedPlace.location.lng);

          const nextLoc: ResolvedLocation = {
            position: {lat, lng},
            resolvedLabel:
              matchedPlace.formattedAddress ?? RESTAURANT_INFO.address,
            isExactAddress,
          };
          setLocationData(nextLoc);
          if (map) {
            map.setCenter(nextLoc.position);
            map.setZoom(isExactAddress ? 16 : 13);
          }
        } else {
          setLookupError('Unable to locate the address on the map.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        lastFetchedQueryRef.current = queryKey;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Map location lookup is currently unavailable.');
      } finally {
        inFlightRef.current = null;
      }
    };

    inFlightRef.current = runLookup();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-[380px] flex-col items-center justify-center bg-[#181310] p-6 text-center sm:h-[440px]">
        <MapPin className="h-8 w-8 text-[#D4A853]" aria-hidden="true" />
        <p className="mt-3 font-display text-2xl font-semibold text-[#F5EFE6]">
          {RESTAURANT_INFO.name}
        </p>
        <p className="mt-1 text-sm text-[#CFC6B8]">{RESTAURANT_INFO.address}</p>
        <a
          href={RESTAURANT_INFO.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 bg-[#D4A853] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase hover:bg-[#E5BD6F]"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          <span>Open in Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] w-full bg-[#181310] sm:h-[440px]">
      {locationData ? (
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={locationData.position}
          defaultZoom={locationData.isExactAddress ? 16 : 13}
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{width: '100%', height: '100%'}}
        >
          <AdvancedMarker
            ref={markerRef}
            position={locationData.position}
            title={RESTAURANT_INFO.name}
            onClick={() => setInfoOpen(true)}
          >
            <Pin
              background="#D4A853"
              borderColor="#0B0A09"
              glyphColor="#0B0A09"
              scale={1.15}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-[#111111]">
                <p className="text-sm font-bold">{RESTAURANT_INFO.name}</p>
                <p className="mt-1 text-xs leading-snug text-[#333333]">
                  {RESTAURANT_INFO.address}
                </p>
                {!locationData.isExactAddress && (
                  <p className="mt-1 text-[11px] text-[#555555]">
                    Map centered on {locationData.resolvedLabel}
                  </p>
                )}
                <a
                  href={RESTAURANT_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-semibold text-[#8A641A] underline"
                >
                  Get Directions
                </a>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      ) : (
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
          <MapPin className="h-7 w-7 text-[#D4A853]" aria-hidden="true" />
          <p className="mt-3 text-sm text-[#CFC6B8]">
            {lookupError ?? 'Locating Malhotri Suupra on Google Maps...'}
          </p>
          {lookupError && (
            <a
              href={RESTAURANT_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[42px] items-center gap-2 bg-[#D4A853] px-5 py-2 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase hover:bg-[#E5BD6F]"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function ContactMapSection() {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [partySize, setPartySize] = useState('2 Guests');
  const [preferredTime, setPreferredTime] = useState('7:30 PM');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!guestName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[0-9+\-\s()]{7,18}$/.test(guestPhone.trim())) {
      setFormError('Please enter a valid contact phone number.');
      return;
    }
    if (guestEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setSubmittedSummary(
      `Thank you, ${guestName.trim()}. Your table inquiry for ${partySize} at ${preferredTime} is prepared—send it directly via WhatsApp or Email below, or call ${RESTAURANT_INFO.phone}.`
    );
  };

  const whatsappInquiryHref = `https://wa.me/91${RESTAURANT_INFO.phone}?text=${encodeURIComponent(
    `Hello Malhotri Suupra, table inquiry from ${guestName || 'Guest'} (${guestPhone || 'N/A'}) for ${partySize} around ${preferredTime}. ${notes}`
  )}`;

  const mailtoInquiryHref = `mailto:${RESTAURANT_INFO.email}?subject=${encodeURIComponent(
    `Table Reservation Inquiry — ${guestName || 'Guest'}`
  )}&body=${encodeURIComponent(
    `Restaurant: ${RESTAURANT_INFO.name}\nGuest Name: ${guestName}\nPhone: ${guestPhone}\nEmail: ${guestEmail}\nParty Size: ${partySize}\nPreferred Time: ${preferredTime}\nNotes: ${notes}`
  )}`;

  return (
    <section id="contact" className="border-t border-[#D4A853]/10 bg-[#0B0A09] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4A853] uppercase">
            Visit &amp; Connect
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5EFE6] text-balance sm:text-4xl lg:text-5xl">
            Contact &amp; Location
          </h2>
          <p className="mt-3 text-base text-[#B8AFA2]">
            Reach us directly for table reservations, private family gatherings, or takeaway orders.
          </p>
        </div>

        {/* Top Contact Details & Inquiry Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Official Contact Information & Functional Action Buttons */}
          <div className="flex flex-col justify-between border border-[#D4A853]/20 bg-[#15110E] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
                {RESTAURANT_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-[#D4A853]">
                Hosted by {RESTAURANT_INFO.owner}
              </p>

              <dl className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <User className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A853]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-[#9E9486] uppercase">Owner</dt>
                    <dd className="mt-0.5 font-medium text-[#F5EFE6]">
                      {RESTAURANT_INFO.owner}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A853]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-[#9E9486] uppercase">Address</dt>
                    <dd className="mt-0.5 font-medium text-[#F5EFE6]">
                      {RESTAURANT_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A853]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-[#9E9486] uppercase">Phone</dt>
                    <dd className="mt-0.5 font-medium text-[#F5EFE6] tabular-nums">
                      <a
                        href={`tel:${RESTAURANT_INFO.phone}`}
                        className="hover:text-[#D4A853] hover:underline"
                      >
                        {RESTAURANT_INFO.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A853]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs tracking-[0.14em] text-[#9E9486] uppercase">Email</dt>
                    <dd className="mt-0.5 font-medium text-[#F5EFE6]">
                      <a
                        href={`mailto:${RESTAURANT_INFO.email}`}
                        className="hover:text-[#D4A853] hover:underline"
                      >
                        {RESTAURANT_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Required Functional Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#D4A853]/15 pt-6 sm:grid-cols-2">
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#D4A853] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase transition-colors hover:bg-[#E5BD6F] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={`mailto:${RESTAURANT_INFO.email}?subject=Inquiry%20for%20Malhotri%20Suupra`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#D4A853]/40 bg-[#1B1612] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F5EFE6] uppercase transition-colors hover:border-[#D4A853] hover:text-[#D4A853] whitespace-nowrap"
              >
                <Mail className="h-4 w-4 text-[#D4A853]" aria-hidden="true" />
                <span>Email Us</span>
              </a>

              <a
                href={RESTAURANT_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#D4A853]/40 bg-[#1B1612] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F5EFE6] uppercase transition-colors hover:border-[#D4A853] hover:text-[#D4A853] whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 text-[#D4A853]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-emerald-500/40 bg-[#121D16] px-4 py-2.5 text-xs font-semibold tracking-wider text-emerald-200 uppercase transition-colors hover:border-emerald-400 hover:bg-[#17281D] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Table Inquiry Form */}
          <div className="border border-[#D4A853]/20 bg-[#15110E] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-[#F5EFE6] sm:text-3xl">
              Table Reservation &amp; Dining Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#B8AFA2]">
              Prepare your booking details and send them straight to our host desk.
            </p>

            <form onSubmit={handleInquirySubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="guest-name" className="mb-1.5 block text-xs text-[#C8BFB2]">
                    Full Name *
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Enter your name"
                    className="min-h-[44px] w-full border border-[#D4A853]/20 bg-[#0D0B09] px-3.5 text-sm text-[#F5EFE6] placeholder-[#7C7367] focus:border-[#D4A853] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="guest-phone" className="mb-1.5 block text-xs text-[#C8BFB2]">
                    Phone Number *
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="Your contact number"
                    className="min-h-[44px] w-full border border-[#D4A853]/20 bg-[#0D0B09] px-3.5 text-sm text-[#F5EFE6] placeholder-[#7C7367] tabular-nums focus:border-[#D4A853] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="guest-email" className="mb-1.5 block text-xs text-[#C8BFB2]">
                    Email (Optional)
                  </label>
                  <input
                    id="guest-email"
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-h-[44px] w-full border border-[#D4A853]/20 bg-[#0D0B09] px-3.5 text-sm text-[#F5EFE6] placeholder-[#7C7367] focus:border-[#D4A853] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="party-size" className="mb-1.5 block text-xs text-[#C8BFB2]">
                    Party Size
                  </label>
                  <select
                    id="party-size"
                    value={partySize}
                    onChange={(e) => setPartySize(e.target.value)}
                    className="min-h-[44px] w-full border border-[#D4A853]/20 bg-[#0D0B09] px-3.5 text-sm text-[#F5EFE6] focus:border-[#D4A853] focus:outline-none"
                  >
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="8+ Family Table">8+ Family Table</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="preferred-time" className="mb-1.5 block text-xs text-[#C8BFB2]">
                    Preferred Time
                  </label>
                  <select
                    id="preferred-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="min-h-[44px] w-full border border-[#D4A853]/20 bg-[#0D0B09] px-3.5 text-sm text-[#F5EFE6] focus:border-[#D4A853] focus:outline-none"
                  >
                    <option value="1:00 PM (Lunch)">1:00 PM (Lunch)</option>
                    <option value="2:30 PM (Lunch)">2:30 PM (Lunch)</option>
                    <option value="7:30 PM (Dinner)">7:30 PM (Dinner)</option>
                    <option value="8:30 PM (Dinner)">8:30 PM (Dinner)</option>
                    <option value="9:30 PM (Dinner)">9:30 PM (Dinner)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="guest-notes" className="mb-1.5 block text-xs text-[#C8BFB2]">
                  Special Requests
                </label>
                <textarea
                  id="guest-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dietary preferences, celebration seating, or takeaway inquiries..."
                  className="w-full border border-[#D4A853]/20 bg-[#0D0B09] p-3.5 text-sm text-[#F5EFE6] placeholder-[#7C7367] focus:border-[#D4A853] focus:outline-none"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="border border-red-400/40 bg-red-950/40 px-4 py-3 text-sm text-red-200"
                >
                  {formError}
                </div>
              )}

              {submittedSummary && (
                <div
                  role="status"
                  className="border border-[#D4A853]/40 bg-[#221A14] p-4 text-sm text-[#F5EFE6]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A853]"
                      aria-hidden="true"
                    />
                    <div>
                      <p>{submittedSummary}</p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <a
                          href={whatsappInquiryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send on WhatsApp</span>
                        </a>
                        <a
                          href={mailtoInquiryHref}
                          className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D4A853]/40 bg-[#15110E] px-4 py-1.5 text-xs font-semibold text-[#E8C57B] hover:border-[#D4A853]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via Email</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center justify-center bg-[#D4A853] px-7 py-3 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase transition-colors hover:bg-[#E5BD6F]"
              >
                Prepare Reservation Request
              </button>
            </form>
          </div>
        </div>

        {/* Interactive Google Map Section */}
        <div className="mt-10 overflow-hidden border border-[#D4A853]/25 bg-[#15110E]">
          <div className="flex flex-col justify-between gap-3 border-b border-[#D4A853]/15 px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#D4A853] uppercase">
                Location Map
              </p>
              <p className="mt-0.5 text-sm text-[#F5EFE6]">{RESTAURANT_INFO.address}</p>
            </div>
            <a
              href={RESTAURANT_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 border border-[#D4A853]/35 px-4 py-2 text-xs font-semibold tracking-wider text-[#E8C57B] uppercase transition-colors hover:border-[#D4A853] hover:bg-[#221B16] whitespace-nowrap shrink-0"
            >
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>

          {MAPS_API_KEY ? (
            <APIProvider
              apiKey={MAPS_API_KEY}
              libraries={['places', 'marker']}
              language="en"
              region="IN"
            >
              <RestaurantMapInner />
            </APIProvider>
          ) : (
            <div className="flex h-[340px] flex-col items-center justify-center bg-[#181310] p-6 text-center">
              <MapPin className="h-8 w-8 text-[#D4A853]" aria-hidden="true" />
              <p className="mt-3 font-display text-2xl font-semibold text-[#F5EFE6]">
                {RESTAURANT_INFO.name}
              </p>
              <p className="mt-1 text-sm text-[#CFC6B8]">{RESTAURANT_INFO.address}</p>
              <a
                href={RESTAURANT_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 bg-[#D4A853] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase hover:bg-[#E5BD6F]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
