import {useState} from 'react';
import {Plus, RotateCcw, Trash2, X} from 'lucide-react';
import {
  MENU_CATEGORIES,
  RESTAURANT_IMAGES,
  type MenuCategory,
  type MenuItem,
  type OpeningHourRow,
} from '../data/restaurantData';

interface OwnerEditorModalProps {
  initialTab: 'menu' | 'hours';
  items: MenuItem[];
  hours: OpeningHourRow[];
  onSaveItems: (next: MenuItem[]) => void;
  onSaveHours: (next: OpeningHourRow[]) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

const DEFAULT_CATEGORY_IMAGE: Record<MenuCategory, string | undefined> = {
  Starters: RESTAURANT_IMAGES.tandooriPlatter,
  'Main Course': RESTAURANT_IMAGES.chefCraft,
  'Indian Specialities': RESTAURANT_IMAGES.signatureBiryani,
  'Chinese Cuisine': RESTAURANT_IMAGES.chineseWok,
  Beverages: undefined,
  Desserts: RESTAURANT_IMAGES.signatureDessert,
};

export function OwnerEditorModal({
  initialTab,
  items,
  hours,
  onSaveItems,
  onSaveHours,
  onResetDefaults,
  onClose,
}: OwnerEditorModalProps) {
  const [tab, setTab] = useState<'menu' | 'hours'>(initialTab);
  const [draftItems, setDraftItems] = useState<MenuItem[]>(items);
  const [draftHours, setDraftHours] = useState<OpeningHourRow[]>(hours);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<MenuCategory>('Starters');
  const [newPrice, setNewPrice] = useState('350');
  const [newDietary, setNewDietary] = useState<'Vegetarian' | 'Non-Vegetarian'>('Vegetarian');
  const [newDescription, setNewDescription] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const handleItemFieldChange = <K extends keyof MenuItem>(
    id: string,
    field: K,
    value: MenuItem[K]
  ) => {
    setDraftItems((prev) =>
      prev.map((item) => (item.id === id ? {...item, [field]: value} : item))
    );
  };

  const handleDeleteItem = (id: string) => {
    setDraftItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(newPrice);
    if (!newName.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) return;

    const added: MenuItem = {
      id: `custom-${Date.now()}`,
      name: newName.trim(),
      category: newCategory,
      price: Math.round(parsedPrice),
      dietary: newDietary,
      description:
        newDescription.trim() ||
        'Prepared fresh to order in the Malhotri Suupra kitchen.',
      image: DEFAULT_CATEGORY_IMAGE[newCategory],
    };

    setDraftItems((prev) => [added, ...prev]);
    setNewName('');
    setNewDescription('');
    setNewPrice('350');
    setSavedNotice('Dish added to draft. Click "Save All Changes" to publish.');
  };

  const handleHoursChange = (id: string, field: keyof OpeningHourRow, value: string) => {
    setDraftHours((prev) =>
      prev.map((row) => (row.id === id ? {...row, [field]: value} : row))
    );
  };

  const handleSaveAll = () => {
    onSaveItems(draftItems);
    onSaveHours(draftHours);
    setSavedNotice('Menu prices and opening hours updated.');
    setTimeout(() => {
      onClose();
    }, 500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Owner Menu and Hours Editor"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0A09]/85 p-4 backdrop-blur-sm"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col border border-[#D4A853]/30 bg-[#14100E] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D4A853]/15 px-6 py-4">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#D4A853] uppercase">
              Malhotri Suupra Management
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#F5EFE6]">
              Owner Menu &amp; Hours Editor
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="flex h-10 w-10 items-center justify-center border border-[#D4A853]/25 text-[#F5EFE6] hover:border-[#D4A853] hover:text-[#D4A853]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sub-Navigation Tabs */}
        <div className="flex items-center justify-between gap-4 border-b border-[#D4A853]/15 bg-[#110D0B] px-6 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('menu')}
              className={`min-h-[38px] px-4 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                tab === 'menu'
                  ? 'bg-[#D4A853] text-[#0B0A09]'
                  : 'border border-[#D4A853]/20 text-[#CFC6B8] hover:text-[#F5EFE6]'
              }`}
            >
              Menu Items ({draftItems.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('hours')}
              className={`min-h-[38px] px-4 py-1.5 text-xs font-semibold tracking-wider uppercase ${
                tab === 'hours'
                  ? 'bg-[#D4A853] text-[#0B0A09]'
                  : 'border border-[#D4A853]/20 text-[#CFC6B8] hover:text-[#F5EFE6]'
              }`}
            >
              Opening Hours
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              onClose();
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#D4A853]/20 px-3 py-1.5 text-xs font-medium text-[#B8AFA2] hover:border-[#D4A853]/50 hover:text-[#F5EFE6]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restore Defaults</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {savedNotice && (
            <div className="mb-5 border border-[#D4A853]/40 bg-[#231B15] px-4 py-3 text-sm text-[#E8C57B]">
              {savedNotice}
            </div>
          )}

          {tab === 'menu' ? (
            <div className="space-y-8">
              {/* Quick Add Form */}
              <form
                onSubmit={handleAddItem}
                className="border border-[#D4A853]/20 bg-[#1A1410] p-5"
              >
                <h3 className="font-display text-xl font-semibold text-[#F5EFE6]">
                  Add New Dish
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Dish name"
                    aria-label="New dish name"
                    className="min-h-[42px] border border-[#D4A853]/20 bg-[#0F0C0A] px-3 text-sm text-[#F5EFE6] placeholder-[#8E8477] focus:border-[#D4A853] focus:outline-none"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as MenuCategory)}
                    aria-label="New dish category"
                    className="min-h-[42px] border border-[#D4A853]/20 bg-[#0F0C0A] px-3 text-sm text-[#F5EFE6] focus:border-[#D4A853] focus:outline-none"
                  >
                    {MENU_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <select
                    value={newDietary}
                    onChange={(e) =>
                      setNewDietary(e.target.value as 'Vegetarian' | 'Non-Vegetarian')
                    }
                    aria-label="New dish dietary type"
                    className="min-h-[42px] border border-[#D4A853]/20 bg-[#0F0C0A] px-3 text-sm text-[#F5EFE6] focus:border-[#D4A853] focus:outline-none"
                  >
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Non-Vegetarian">Non-Vegetarian</option>
                  </select>
                  <input
                    type="number"
                    min={1}
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="Price (INR)"
                    aria-label="New dish price"
                    className="min-h-[42px] border border-[#D4A853]/20 bg-[#0F0C0A] px-3 text-sm text-[#F5EFE6] tabular-nums focus:border-[#D4A853] focus:outline-none"
                  />
                </div>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Short dish description..."
                    aria-label="New dish description"
                    className="min-h-[42px] flex-1 border border-[#D4A853]/20 bg-[#0F0C0A] px-3 text-sm text-[#F5EFE6] placeholder-[#8E8477] focus:border-[#D4A853] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 bg-[#D4A853] px-5 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase hover:bg-[#E5BD6F] whitespace-nowrap"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add Dish</span>
                  </button>
                </div>
              </form>

              {/* Editable List */}
              <div className="space-y-3">
                {draftItems.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 gap-3 border border-[#D4A853]/15 bg-[#181310] p-4 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="sm:col-span-4">
                      <label className="mb-1 block text-[11px] text-[#9E9486] uppercase">
                        Dish Name
                      </label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => handleItemFieldChange(item.id, 'name', e.target.value)}
                        className="min-h-[38px] w-full border border-[#D4A853]/20 bg-[#0F0C0A] px-2.5 text-sm text-[#F5EFE6] focus:border-[#D4A853] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="mb-1 block text-[11px] text-[#9E9486] uppercase">
                        Category
                      </label>
                      <select
                        value={item.category}
                        onChange={(e) =>
                          handleItemFieldChange(
                            item.id,
                            'category',
                            e.target.value as MenuCategory
                          )
                        }
                        className="min-h-[38px] w-full border border-[#D4A853]/20 bg-[#0F0C0A] px-2.5 text-sm text-[#F5EFE6] focus:border-[#D4A853] focus:outline-none"
                      >
                        {MENU_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-[11px] text-[#9E9486] uppercase">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={item.price}
                        onChange={(e) =>
                          handleItemFieldChange(
                            item.id,
                            'price',
                            Math.max(1, Number(e.target.value) || 0)
                          )
                        }
                        className="min-h-[38px] w-full border border-[#D4A853]/20 bg-[#0F0C0A] px-2.5 text-sm text-[#E8C57B] tabular-nums focus:border-[#D4A853] focus:outline-none"
                      />
                    </div>
                    <div className="flex items-end justify-between gap-2 sm:col-span-3 sm:justify-end">
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 border border-red-400/30 px-3 py-1.5 text-xs text-red-300 hover:bg-red-950/50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                    <div className="sm:col-span-12">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) =>
                          handleItemFieldChange(item.id, 'description', e.target.value)
                        }
                        aria-label={`Description for ${item.name}`}
                        className="min-h-[36px] w-full border border-[#D4A853]/15 bg-[#0F0C0A] px-2.5 text-xs text-[#CFC6B8] focus:border-[#D4A853] focus:outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-[#B8AFA2]">
                Edit the sample opening hours displayed on your website:
              </p>
              {draftHours.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 gap-3 border border-[#D4A853]/15 bg-[#181310] p-4 sm:grid-cols-3"
                >
                  <div>
                    <label className="mb-1 block text-[11px] text-[#9E9486] uppercase">
                      Days
                    </label>
                    <input
                      type="text"
                      value={row.dayRange}
                      onChange={(e) => handleHoursChange(row.id, 'dayRange', e.target.value)}
                      className="min-h-[40px] w-full border border-[#D4A853]/20 bg-[#0F0C0A] px-3 text-sm text-[#F5EFE6] focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#9E9486] uppercase">
                      Hours
                    </label>
                    <input
                      type="text"
                      value={row.hours}
                      onChange={(e) => handleHoursChange(row.id, 'hours', e.target.value)}
                      className="min-h-[40px] w-full border border-[#D4A853]/20 bg-[#0F0C0A] px-3 text-sm text-[#E8C57B] tabular-nums focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-[#9E9486] uppercase">
                      Note
                    </label>
                    <input
                      type="text"
                      value={row.note ?? ''}
                      onChange={(e) => handleHoursChange(row.id, 'note', e.target.value)}
                      className="min-h-[40px] w-full border border-[#D4A853]/20 bg-[#0F0C0A] px-3 text-sm text-[#CFC6B8] focus:border-[#D4A853] focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-[#D4A853]/15 bg-[#110D0B] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] border border-[#D4A853]/25 px-5 py-2 text-xs font-semibold tracking-wider text-[#CFC6B8] uppercase hover:text-[#F5EFE6]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSaveAll}
            className="min-h-[42px] bg-[#D4A853] px-6 py-2 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase hover:bg-[#E5BD6F]"
          >
            Save All Changes
          </button>
        </div>
      </div>
    </div>
  );
}
