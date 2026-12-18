export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | 'Indian Specialities'
  | 'Chinese Cuisine'
  | 'Beverages'
  | 'Desserts';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  dietary: 'Vegetarian' | 'Non-Vegetarian';
  isSignature?: boolean;
  image?: string;
}

export interface OpeningHourRow {
  id: string;
  dayRange: string;
  hours: string;
  note?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Restaurant Interior' | 'Delicious Food' | 'Dining Experience' | 'Special Dishes';
  caption: string;
  image: string;
  span?: 'wide' | 'standard';
}

export interface SampleTestimonial {
  id: string;
  guestName: string;
  occasion: string;
  quote: string;
}

/**
 * Core Restaurant Information
 * Update any contact or location details here and they will reflect across the website.
 */
export const RESTAURANT_INFO = {
  name: 'Malhotri Suupra',
  upperName: 'MALHOTRI SUUPRA',
  owner: 'Mahesh Singania',
  address: 'Lucknow, Amos, 9th Cross, 2nd Building',
  phone: '1234567890',
  email: 'metaai06@gmail.com',
  tagline: 'Experience the Taste of Something Special.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Lucknow%2C+Amos%2C+9th+Cross%2C+2nd+Building',
  whatsappUrl:
    'https://wa.me/911234567890?text=Hello%20Malhotri%20Suupra%2C%20I%20would%20like%20to%20inquire%20about%20dining%20or%20table%20availability.',
} as const;

export const RESTAURANT_IMAGES = {
  heroInterior: '/src/assets/images/hero_restaurant_dining_1796807438511.jpg',
  signatureBiryani: '/src/assets/images/dish_signature_biryani_1796807438585.jpg',
  tandooriPlatter: '/src/assets/images/dish_tandoori_platter_1796807438747.jpg',
  chineseWok: '/src/assets/images/dish_chinese_wok_1796807439351.jpg',
  signatureDessert: '/src/assets/images/dish_signature_dessert_1796807439806.jpg',
  chefCraft: '/src/assets/images/chef_craft_gallery_1796807440935.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  'Indian Specialities',
  'Chinese Cuisine',
  'Beverages',
  'Desserts',
];

/**
 * Editable Menu Catalog
 * The restaurant owner can update prices, names, or descriptions directly below
 * OR use the interactive "Edit Menu & Hours" panel in the browser.
 */
export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'starter-1',
    name: 'Charcoal Paneer & Seekh Platter',
    category: 'Starters',
    description:
      'Tandoor-charred cottage cheese skewers and spiced herb seekh kebabs served with fresh mint chutney and pickled shallots.',
    price: 420,
    dietary: 'Vegetarian',
    isSignature: true,
    image: RESTAURANT_IMAGES.tandooriPlatter,
  },
  {
    id: 'starter-2',
    name: 'Amritsari Murgh Tikka',
    category: 'Starters',
    description:
      'Succulent chicken morsels marinated overnight in hung curd, roasted cumin, and Kashmiri chili, finished over live charcoal.',
    price: 460,
    dietary: 'Non-Vegetarian',
    image: RESTAURANT_IMAGES.tandooriPlatter,
  },
  {
    id: 'starter-3',
    name: 'Crispy Lotus Stem & Sesame',
    category: 'Starters',
    description:
      'Thinly sliced lotus root wok-tossed in honey-chili glaze, toasted white sesame, and spring onion greens.',
    price: 340,
    dietary: 'Vegetarian',
    image: RESTAURANT_IMAGES.chineseWok,
  },

  // Main Course
  {
    id: 'main-1',
    name: 'Dal Suupra Slow-Simmered',
    category: 'Main Course',
    description:
      'Whole black lentils simmered for 18 hours with heirloom tomato puree, fenugreek leaves, and white butter.',
    price: 360,
    dietary: 'Vegetarian',
    isSignature: true,
    image: RESTAURANT_IMAGES.chefCraft,
  },
  {
    id: 'main-2',
    name: 'Murgh Makhani Heritage Bowl',
    category: 'Main Course',
    description:
      'Tandoor-roasted chicken tikka folded into a velvety roasted-tomato and kasuri methi reduction.',
    price: 490,
    dietary: 'Non-Vegetarian',
    image: RESTAURANT_IMAGES.chefCraft,
  },
  {
    id: 'main-3',
    name: 'Paneer Lababdar & Garlic Naan',
    category: 'Main Course',
    description:
      'Soft malai paneer cubes simmered in a rich cashew-onion gravy paired with blistered clay-oven garlic naan.',
    price: 410,
    dietary: 'Vegetarian',
    image: RESTAURANT_IMAGES.tandooriPlatter,
  },

  // Indian Specialities
  {
    id: 'indian-1',
    name: 'Royal Lucknowi Saffron Dum Biryani',
    category: 'Indian Specialities',
    description:
      'Long-grain aged basmati layered with saffron milk, caramelized onions, kewra essence, and slow-sealed in a copper handi.',
    price: 480,
    dietary: 'Non-Vegetarian',
    isSignature: true,
    image: RESTAURANT_IMAGES.signatureBiryani,
  },
  {
    id: 'indian-2',
    name: 'Awadhi Subz Dum Handi',
    category: 'Indian Specialities',
    description:
      'Seasonal market vegetables, saffron basmati rice, mint, and rose-petal spice blend sealed under golden pastry.',
    price: 390,
    dietary: 'Vegetarian',
    image: RESTAURANT_IMAGES.signatureBiryani,
  },
  {
    id: 'indian-3',
    name: 'Galouti Kebab & Ulta Tawa Paratha',
    category: 'Indian Specialities',
    description:
      'Melt-in-mouth smoked medallions infused with 32 aromatic Lucknowi spices served on crisp saffron-brushed flatbread.',
    price: 440,
    dietary: 'Non-Vegetarian',
    isSignature: true,
    image: RESTAURANT_IMAGES.tandooriPlatter,
  },

  // Chinese Cuisine
  {
    id: 'chinese-1',
    name: 'Wok-Seared Chili Garlic Greens & Tofu',
    category: 'Chinese Cuisine',
    description:
      'Baby bok choy, crispy lotus stem, and silken tofu seared over high flame in aged soy and burnt garlic oil.',
    price: 360,
    dietary: 'Vegetarian',
    isSignature: true,
    image: RESTAURANT_IMAGES.chineseWok,
  },
  {
    id: 'chinese-2',
    name: 'Szechuan Peppercorn Chicken',
    category: 'Chinese Cuisine',
    description:
      'Tender wok-fried chicken strips tossed with crushed Szechuan peppercorns, bell peppers, and scallion stems.',
    price: 430,
    dietary: 'Non-Vegetarian',
    image: RESTAURANT_IMAGES.chineseWok,
  },
  {
    id: 'chinese-3',
    name: 'Burnt Garlic Hakka Noodles',
    category: 'Chinese Cuisine',
    description:
      'Artisanal wheat noodles wok-tossed with julienned vegetables, toasted garlic crisps, and dark soy reduction.',
    price: 310,
    dietary: 'Vegetarian',
    image: RESTAURANT_IMAGES.chineseWok,
  },

  // Beverages
  {
    id: 'bev-1',
    name: 'Saffron & Rose Badam Thandai',
    category: 'Beverages',
    description:
      'Chilled stone-ground almond milk infused with Kashmiri saffron strands, green cardamom, and Damascus rose petals.',
    price: 190,
    dietary: 'Vegetarian',
    isSignature: true,
  },
  {
    id: 'bev-2',
    name: 'Smoked Tamarind & Ginger Cooler',
    category: 'Beverages',
    description:
      'Tangy house-pressed tamarind reduction shaken with fresh ginger juice, black salt, and sparkling soda.',
    price: 160,
    dietary: 'Vegetarian',
  },
  {
    id: 'bev-3',
    name: 'Spiced Kullad Masala Chai',
    category: 'Beverages',
    description:
      'Assam single-estate tea brewed with crushed ginger, cinnamon bark, and cardamom pods served steaming.',
    price: 120,
    dietary: 'Vegetarian',
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Saffron Gulab Jamun on Pistachio Rabri',
    category: 'Desserts',
    description:
      'Warm golden khoya dumplings steeped in cardamom syrup, resting over chilled slow-reduced pistachio rabri and edible gold leaf.',
    price: 240,
    dietary: 'Vegetarian',
    isSignature: true,
    image: RESTAURANT_IMAGES.signatureDessert,
  },
  {
    id: 'dessert-2',
    name: 'Kesar Malai Kulfi',
    category: 'Desserts',
    description:
      'Traditional slow-churned condensed milk kulfi studded with roasted almonds, cardamom, and saffron threads.',
    price: 210,
    dietary: 'Vegetarian',
    image: RESTAURANT_IMAGES.signatureDessert,
  },
  {
    id: 'dessert-3',
    name: 'Dark Chocolate & Cardamom Tart',
    category: 'Desserts',
    description:
      '70% dark chocolate ganache infused with green cardamom on a crisp roasted-almond sablé crust.',
    price: 260,
    dietary: 'Vegetarian',
    image: RESTAURANT_IMAGES.signatureDessert,
  },
];

export const SPECIAL_DISHES = [
  {
    id: 'special-biryani',
    name: 'Royal Lucknowi Saffron Dum Biryani',
    category: 'Indian Specialities' as MenuCategory,
    price: 480,
    description:
      'Aromatic aged basmati layered with hand-pounded spices, golden shallots, and saffron threads, slow-cooked in a sealed hammered copper handi.',
    image: RESTAURANT_IMAGES.signatureBiryani,
  },
  {
    id: 'special-platter',
    name: 'Charcoal Tandoori Kebab & Paneer Platter',
    category: 'Starters' as MenuCategory,
    price: 420,
    description:
      'Smoky clay-oven skewers charred over glowing embers and served tableside with whipped mint-coriander chutney and pickled onions.',
    image: RESTAURANT_IMAGES.tandooriPlatter,
  },
  {
    id: 'special-wok',
    name: 'Wok-Seared Crispy Lotus & Asian Greens',
    category: 'Chinese Cuisine' as MenuCategory,
    price: 360,
    description:
      'High-flame wok craft pairing caramelized chili-garlic lotus stem with tender charred bok choy and toasted white sesame.',
    image: RESTAURANT_IMAGES.chineseWok,
  },
  {
    id: 'special-dessert',
    name: 'Saffron Gulab Jamun & Pistachio Rabri',
    category: 'Desserts' as MenuCategory,
    price: 240,
    description:
      'Warm cardamom-scented khoya dumpling nestled in chilled pistachio rabri, finished with crushed green pistachios and delicate gold leaf.',
    image: RESTAURANT_IMAGES.signatureDessert,
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Evening Dining Room',
    category: 'Restaurant Interior',
    caption: 'Warm walnut paneling, brushed brass pendants, and candlelit basalt tables.',
    image: RESTAURANT_IMAGES.heroInterior,
    span: 'wide',
  },
  {
    id: 'gal-2',
    title: 'At the Kitchen Pass',
    category: 'Dining Experience',
    caption: 'Every copper handi finished to order with fresh herbs and warm spices.',
    image: RESTAURANT_IMAGES.chefCraft,
    span: 'standard',
  },
  {
    id: 'gal-3',
    title: 'Lucknowi Copper Handi Biryani',
    category: 'Special Dishes',
    caption: 'Fragrant saffron basmati steamed slowly under authentic dum pressure.',
    image: RESTAURANT_IMAGES.signatureBiryani,
    span: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Charcoal Tandoor Skewers',
    category: 'Delicious Food',
    caption: 'Smoky skewers served straight from the live charcoal hearth.',
    image: RESTAURANT_IMAGES.tandooriPlatter,
    span: 'standard',
  },
  {
    id: 'gal-5',
    title: 'High-Flame Wok Craft',
    category: 'Delicious Food',
    caption: 'Crisp lotus stem and glazed greens tossed with burnt garlic and sesame.',
    image: RESTAURANT_IMAGES.chineseWok,
    span: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Saffron & Pistachio Finale',
    category: 'Special Dishes',
    caption: 'Handcrafted Indian sweets plated in dark stoneware.',
    image: RESTAURANT_IMAGES.signatureDessert,
    span: 'wide',
  },
];

/**
 * Editable Sample Opening Hours
 */
export const INITIAL_OPENING_HOURS: OpeningHourRow[] = [
  {
    id: 'hrs-1',
    dayRange: 'Monday – Thursday',
    hours: '12:00 PM – 10:30 PM',
    note: 'Sample weekday hours',
  },
  {
    id: 'hrs-2',
    dayRange: 'Friday – Saturday',
    hours: '12:00 PM – 11:30 PM',
    note: 'Sample weekend dinner hours',
  },
  {
    id: 'hrs-3',
    dayRange: 'Sunday',
    hours: '12:00 PM – 11:00 PM',
    note: 'Sample family dining hours',
  },
  {
    id: 'hrs-4',
    dayRange: 'Kitchen Last Order',
    hours: '30 mins prior to close',
    note: 'Dine-in & takeaway',
  },
];

/**
 * Clearly Labelled Sample Customer Testimonials (Placeholder Copy)
 */
export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    guestName: 'Sample Guest — Family Dinner',
    occasion: 'Illustrative Sample Testimonial',
    quote:
      'Placeholder quote: The copper handi biryani and warm evening lighting created a calm, memorable family celebration with attentive table service.',
  },
  {
    id: 'sample-2',
    guestName: 'Sample Guest — Evening Gathering',
    occasion: 'Illustrative Sample Testimonial',
    quote:
      'Placeholder quote: Having both smoky charcoal starters and crisp wok-seared Chinese dishes on the same table made everyone in our group happy.',
  },
  {
    id: 'sample-3',
    guestName: 'Sample Guest — Dessert & Chai',
    occasion: 'Illustrative Sample Testimonial',
    quote:
      'Placeholder quote: Finishing dinner with warm gulab jamun on chilled pistachio rabri felt unhurried, refined, and deeply comforting.',
  },
];
