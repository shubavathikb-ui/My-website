import {useEffect, useState} from 'react';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_OPENING_HOURS,
  type MenuCategory,
  type MenuItem,
  type OpeningHourRow,
} from './data/restaurantData';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {FoodMenuSection} from './components/FoodMenuSection';
import {SpecialDishesSection} from './components/SpecialDishesSection';
import {GallerySection} from './components/GallerySection';
import {ExperienceSection} from './components/ExperienceSection';
import {ContactMapSection} from './components/ContactMapSection';
import {Footer} from './components/Footer';
import {WhatsAppButton} from './components/WhatsAppButton';
import {OwnerEditorModal} from './components/OwnerEditorModal';

const STORAGE_MENU_KEY = 'malhotri_suupra_menu_v1';
const STORAGE_HOURS_KEY = 'malhotri_suupra_hours_v1';

function loadStoredMenu(): MenuItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_MENU_KEY);
    if (!raw) return INITIAL_MENU_ITEMS;
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) && parsed.length > 0
      ? (parsed as MenuItem[])
      : INITIAL_MENU_ITEMS;
  } catch {
    return INITIAL_MENU_ITEMS;
  }
}

function loadStoredHours(): OpeningHourRow[] {
  try {
    const raw = localStorage.getItem(STORAGE_HOURS_KEY);
    if (!raw) return INITIAL_OPENING_HOURS;
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) && parsed.length > 0
      ? (parsed as OpeningHourRow[])
      : INITIAL_OPENING_HOURS;
  } catch {
    return INITIAL_OPENING_HOURS;
  }
}

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(loadStoredMenu);
  const [openingHours, setOpeningHours] = useState<OpeningHourRow[]>(loadStoredHours);
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'All'>('All');
  const [editorTab, setEditorTab] = useState<'menu' | 'hours' | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleSaveItems = (next: MenuItem[]) => {
    setMenuItems(next);
    try {
      localStorage.setItem(STORAGE_MENU_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleSaveHours = (next: OpeningHourRow[]) => {
    setOpeningHours(next);
    try {
      localStorage.setItem(STORAGE_HOURS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleResetDefaults = () => {
    setMenuItems(INITIAL_MENU_ITEMS);
    setOpeningHours(INITIAL_OPENING_HOURS);
    try {
      localStorage.removeItem(STORAGE_MENU_KEY);
      localStorage.removeItem(STORAGE_HOURS_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5EFE6]">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SpecialDishesSection
          onSelectCategory={(cat) => setActiveCategory(cat)}
        />
        <FoodMenuSection
          items={menuItems}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onOpenEditor={() => setEditorTab('menu')}
        />
        <GallerySection />
        <ExperienceSection
          hours={openingHours}
          onEditHours={() => setEditorTab('hours')}
        />
        <ContactMapSection />
      </main>

      <Footer
        hours={openingHours}
        onOpenEditor={() => setEditorTab('menu')}
      />

      <WhatsAppButton />

      {editorTab !== null && (
        <OwnerEditorModal
          initialTab={editorTab}
          items={menuItems}
          hours={openingHours}
          onSaveItems={handleSaveItems}
          onSaveHours={handleSaveHours}
          onResetDefaults={handleResetDefaults}
          onClose={() => setEditorTab(null)}
        />
      )}
    </div>
  );
}
