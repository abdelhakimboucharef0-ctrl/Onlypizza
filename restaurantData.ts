/**
 * ============================================================================
 * RESTAURANT CONFIGURATION
 * ============================================================================
 * Edit the variables below to quickly customize the restaurant name, address,
 * phone numbers, Google Maps link, opening hours, story, and menu items.
 * ============================================================================
 */

export type MenuCategoryId = 'starters' | 'mains' | 'drinks' | 'desserts';

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  note?: string;
}

export interface DaySchedule {
  dayIndex: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  dayName: string;
  shortName: string;
  isOpen: boolean;
  openMinutes: number; // Minutes from midnight (e.g. 11:00 AM = 660)
  closeMinutes: number; // Minutes from midnight (e.g. 9:00 PM = 1260)
  displayHours: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const RESTAURANT_INFO = {
  name: "Tony's New York Pizza",
  shortName: "Tony's NY Pizza",
  cuisine: 'Authentic New York-Style Pizzeria & Italian Kitchen',
  tagline:
    'Hand-tossed thin-crust pies, slow-simmered marinara, and hot oven classics served fresh on Jones Road.',
  rating: 4.7,
  reviewCountLabel: '1,247 Google Reviews',
  addressLine1: '10511 Jones Rd #B',
  addressLine2: 'Houston, TX 77065',
  fullAddress: '10511 Jones Rd #B, Houston, TX 77065, United States',
  neighborhoodNote: 'Located in the Jones Rd plaza with free storefront parking.',
  phoneDisplay: '(281) 469-4106',
  phoneHref: 'tel:+12814694106',
  whatsappNumber: '12814694106',
  whatsappMessage:
    "Hi Tony's New York Pizza! I'd like to place a pickup order or ask about today's specials.",
  googleMapsUrl: 'https://maps.app.goo.gl/EdM157RHKuh3qu1h9?g_st=ac',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Tony%27s%20New%20York%20Pizza%2C%2010511%20Jones%20Rd%20%23B%2C%20Houston%2C%20TX%2077065&t=&z=16&ie=UTF8&iwloc=&output=embed',
  timezone: 'America/Chicago',
  hoursSummary: 'Mon – Sat: 11:00 AM – 9:00 PM',
  sundaySummary: 'Sun: Closed',
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/real_pepperoni_pizza.jpg',
  alt: "Real New York-style pepperoni pizza served fresh at Tony's New York Pizza in Houston",
};

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  {
    dayIndex: 1,
    dayName: 'Monday',
    shortName: 'Mon',
    isOpen: true,
    openMinutes: 11 * 60,
    closeMinutes: 21 * 60,
    displayHours: '11:00 AM – 9:00 PM',
  },
  {
    dayIndex: 2,
    dayName: 'Tuesday',
    shortName: 'Tue',
    isOpen: true,
    openMinutes: 11 * 60,
    closeMinutes: 21 * 60,
    displayHours: '11:00 AM – 9:00 PM',
  },
  {
    dayIndex: 3,
    dayName: 'Wednesday',
    shortName: 'Wed',
    isOpen: true,
    openMinutes: 11 * 60,
    closeMinutes: 21 * 60,
    displayHours: '11:00 AM – 9:00 PM',
  },
  {
    dayIndex: 4,
    dayName: 'Thursday',
    shortName: 'Thu',
    isOpen: true,
    openMinutes: 11 * 60,
    closeMinutes: 21 * 60,
    displayHours: '11:00 AM – 9:00 PM',
  },
  {
    dayIndex: 5,
    dayName: 'Friday',
    shortName: 'Fri',
    isOpen: true,
    openMinutes: 11 * 60,
    closeMinutes: 21 * 60,
    displayHours: '11:00 AM – 9:00 PM',
  },
  {
    dayIndex: 6,
    dayName: 'Saturday',
    shortName: 'Sat',
    isOpen: true,
    openMinutes: 11 * 60,
    closeMinutes: 21 * 60,
    displayHours: '11:00 AM – 9:00 PM',
  },
  {
    dayIndex: 0,
    dayName: 'Sunday',
    shortName: 'Sun',
    isOpen: false,
    openMinutes: 0,
    closeMinutes: 0,
    displayHours: 'Closed',
  },
];

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string; subtitle: string }[] = [
  {
    id: 'starters',
    label: 'Starters',
    subtitle: 'Oven-baked knots, crispy wings, and house Italian sides',
  },
  {
    id: 'mains',
    label: 'Main Courses',
    subtitle: 'Hand-tossed 16" NY pies, Sicilian pan slices, calzones & baked pasta',
  },
  {
    id: 'drinks',
    label: 'Drinks',
    subtitle: 'Italian sodas, classic fountain pours & fresh brewed tea',
  },
  {
    id: 'desserts',
    label: 'Desserts',
    subtitle: 'House-filled Sicilian cannoli, tiramisu & New York cheesecake',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'pepperoni-rolls',
    category: 'starters',
    name: 'Golden Pepperoni Rolls (6 pcs)',
    description:
      'Hand-rolled pizza dough stuffed with pepperoni and melted mozzarella, baked golden brown and served with warm house marinara.',
    price: 8.95,
    note: 'House Favorite',
  },
  {
    id: 'garlic-knots',
    category: 'starters',
    name: 'Baked Garlic Knots (6 pcs)',
    description:
      'Hand-tied pizza dough brushed with roasted garlic butter, parsley, and grated Pecorino Romano, served with warm marinara.',
    price: 6.95,
  },
  {
    id: 'sicilian-rice-balls',
    category: 'starters',
    name: 'Crispy Arancini Rice Balls',
    description:
      'Golden-fried saffron risotto spheres stuffed with seasoned beef ragu, sweet peas, and melted mozzarella.',
    price: 8.5,
  },
  {
    id: 'mozzarella-sticks',
    category: 'starters',
    name: 'Hand-Breaded Mozzarella Sticks',
    description:
      'Thick-cut whole-milk mozzarella fried crisp in Italian herb breadcrumbs with house marinara.',
    price: 8.95,
    note: 'Vegetarian',
  },
  {
    id: 'buffalo-wings',
    category: 'starters',
    name: 'Oven-Roasted NY Wings (10 pcs)',
    description:
      'Jumbo wings tossed in classic Buffalo, garlic parmesan, or honey BBQ with crisp celery and ranch or bleu cheese.',
    price: 13.5,
  },
  {
    id: 'italian-house-salad',
    category: 'starters',
    name: 'Antipasto & House Salad',
    description:
      'Crisp romaine, vine tomatoes, Kalamata olives, pepperoncini, red onion, and aged provolone with red wine vinaigrette.',
    price: 9.75,
    note: 'Vegetarian',
  },

  // Main Courses
  {
    id: 'tonys-special-pie',
    category: 'mains',
    name: "Tony's Special Pizza (16\" Large)",
    description:
      'Foldable thin-crust New York pie layered with pepperoni, Italian sausage, roasted mushrooms, green bell peppers, and sweet onion.',
    price: 22.95,
    note: 'Signature Pie',
  },
  {
    id: 'classic-ny-pepperoni',
    category: 'mains',
    name: 'Classic NY Cup & Char Pepperoni (16")',
    description:
      'San Marzano-style crushed tomato sauce, whole-milk aged mozzarella, crisp-edged pepperoni, and fresh oregano.',
    price: 19.5,
    note: 'House Favorite',
  },
  {
    id: 'sicilian-deep-dish',
    category: 'mains',
    name: 'Sicilian Square Pan Pie',
    description:
      'Thick, airy olive-oil-baked crust with caramelized edges, rich tomato sauce, provolone, and grated Romano.',
    price: 23.5,
  },
  {
    id: 'margherita-white-pie',
    category: 'mains',
    name: 'Four-Cheese & Garlic White Pie (16")',
    description:
      'Ricotta, fresh mozzarella, provolone, and Romano drizzled with extra-virgin olive oil and sweet basil — no red sauce.',
    price: 19.95,
    note: 'Vegetarian',
  },
  {
    id: 'four-cheese-calzone',
    category: 'mains',
    name: 'Golden Baked Ricotta Calzone',
    description:
      'Folded oven-baked turnover stuffed with whipped ricotta, mozzarella, parmesan, and your choice of Italian sausage or spinach.',
    price: 13.95,
    note: 'Served with Marinara',
  },
  {
    id: 'baked-ziti-al-forno',
    category: 'mains',
    name: 'Baked Ziti al Forno',
    description:
      'Tender ziti tossed in slow-simmered marinara and creamy ricotta, finished under the broiler with bubbling mozzarella.',
    price: 14.95,
    note: 'Includes Garlic Bread',
  },

  // Drinks
  {
    id: 'san-pellegrino-sparkling',
    category: 'drinks',
    name: 'San Pellegrino Sparkling Water',
    description: 'Chilled 500ml glass bottle served with fresh lemon wedge.',
    price: 3.75,
  },
  {
    id: 'italian-blood-orange-soda',
    category: 'drinks',
    name: 'Aranciata Rossa Italian Soda',
    description: 'Crisp Sicilian blood orange sparkling beverage over ice.',
    price: 3.95,
    note: 'House Favorite',
  },
  {
    id: 'fresh-brewed-iced-tea',
    category: 'drinks',
    name: 'Fresh Brewed Iced Tea',
    description: 'Steeped daily — available unsweetened or classic Southern sweet.',
    price: 3.25,
  },
  {
    id: 'classic-fountain-sodas',
    category: 'drinks',
    name: 'Classic Fountain Sodas & Root Beer',
    description: 'Coca-Cola, Diet Coke, Sprite, Dr Pepper, or vintage glass-bottle root beer.',
    price: 3.25,
  },

  // Desserts
  {
    id: 'sicilian-cannoli',
    category: 'desserts',
    name: 'Hand-Filled Sicilian Cannoli (2 pcs)',
    description:
      'Crisp pastry shells piped to order with sweet vanilla ricotta cream, mini dark chocolate chips, and crushed pistachios.',
    price: 7.5,
    note: 'House Favorite',
  },
  {
    id: 'classic-tiramisu',
    category: 'desserts',
    name: 'Espresso Mascarpone Tiramisu',
    description:
      'Savoiardi ladyfingers soaked in bold Italian espresso layered with whipped mascarpone custard and bitter cocoa dust.',
    price: 8.25,
  },
  {
    id: 'ny-style-cheesecake',
    category: 'desserts',
    name: 'New York Velvet Cheesecake',
    description:
      'Dense, creamy classic NY cheesecake on a buttery graham crust, served plain or with wild berry compote.',
    price: 7.95,
  },
];

export const ABOUT_STORY = {
  eyebrow: 'Our Story',
  headline: 'Brooklyn crust craft, baked fresh in Northwest Houston',
  paragraphs: [
    "At Tony's New York Pizza, every pie starts with cold-fermented dough stretched by hand — never pressed — so each slice delivers a crisp golden undercarriage and that unmistakable New York fold.",
    'From quick weekday lunch slices on Jones Road to family-sized Sicilian pan pies and bubbling baked ziti dinners, our kitchen prepares sauces, meatballs, and ricotta fillings in-house every morning.',
  ],
  highlights: [
    { label: 'Dough Fermentation', value: '48 Hours' },
    { label: 'Local Rating', value: '4.7 / 5.0' },
    { label: 'Made Fresh Daily', value: '100% In-House' },
  ],
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'pepperoni-rolls',
    src: '/src/assets/images/real_pepperoni_rolls.jpg',
    alt: "Real golden baked pepperoni rolls with marinara dipping sauce from Tony's New York Pizza",
    caption: 'Golden baked pepperoni rolls & marinara',
  },
  {
    id: 'sicilian-pie',
    src: '/src/assets/images/real_sicilian_pie.png',
    alt: "Real Sicilian square pan pizza with crushed tomato sauce and melted mozzarella from Tony's New York Pizza",
    caption: 'Sicilian square pan pie fresh from the deck',
  },
  {
    id: 'spaghetti-meatballs',
    src: '/src/assets/images/real_pasta_meatballs.png',
    alt: "Real spaghetti and house-made meatballs topped with marinara at Tony's New York Pizza",
    caption: 'Spaghetti & house-made Italian meatballs',
  },
  {
    id: 'storefront-jones-rd',
    src: '/src/assets/images/real_gmaps_storefront.jpg',
    alt: "Storefront of Tony's New York Pizza at 10511 Jones Rd #B, Houston, TX from Google Maps",
    caption: 'Our Jones Road storefront in Houston',
  },
];
