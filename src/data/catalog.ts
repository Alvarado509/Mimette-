export interface RecipeItem {
  number: string;
  title: string;
  time: string;
  servings: string;
  category: string;
}

export type PreviewTabId =
  | 'cookbook'
  | 'ingredients'
  | 'steps-early'
  | 'steps-finish'
  | 'pdf-cover'
  | 'recipe';

export interface PreviewTab {
  id: PreviewTabId;
  label: string;
}

export interface StepPreviewCard {
  number: string;
  title: string;
  caption: string;
  image: string;
  objectPosition: string;
}

export interface BookProduct {
  id: string;
  slug: string;
  title: string;
  coverKicker: string;
  shortTagline: string;
  description: string;
  aboutDetails: string;
  ingredientsNote: string;
  price: number;
  recipeCount: number;
  pageCount: number;
  theme: 'pink' | 'plum' | 'peach';
  coverImage: string;
  coverAlt: string;
  gradientClass: string;
  accentTextClass: string;
  surfaceTintClass: string;
  specs: {
    time: string;
    servings: string;
    equipment: string;
  };
  categories: string[];
  featuredDishes: {
    yieldLabel: string;
    title: string;
    image: string;
  }[];
  stepCards: StepPreviewCard[];
  spotlightRecipe: {
    title: string;
    time: string;
    servings: string;
    note: string;
  };
  includes: string[];
  recipes: RecipeItem[];
}

export interface BundleProduct {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice: number;
  recipeCount: number;
  bookCount: number;
}

export interface CartItem {
  id: string;
  type: 'book' | 'bundle';
  title: string;
  subtitle: string;
  price: number;
  quantity: number;
  image?: string;
  theme?: 'pink' | 'plum' | 'peach' | 'bundle';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type BlogCategory = 'Kitchen Notes' | 'Behind the Books' | 'Pantry Tips';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  relatedBookId: string;
  pullQuote: string;
  paragraphs: string[];
}

export const PREVIEW_IMAGES = {
  ingredients: '/src/assets/images/preview_ingredients_1798299222748.jpg',
  stepsEarly: '/src/assets/images/preview_steps_early_1798299225099.jpg',
  stepsFinish: '/src/assets/images/preview_steps_finish_1798299224487.jpg',
};

export const PREVIEW_TABS: PreviewTab[] = [
  { id: 'cookbook', label: 'The cookbook' },
  { id: 'ingredients', label: 'Ingredients' },
  { id: 'steps-early', label: 'Steps 1-3' },
  { id: 'steps-finish', label: 'Steps 4-6' },
  { id: 'pdf-cover', label: 'PDF cover' },
  { id: 'recipe', label: 'The recipe' },
];

export const BOOKS: BookProduct[] = [
  {
    id: 'pasta-night',
    slug: 'pasta-night',
    title: 'Pasta Night',
    coverKicker: 'Volume 01',
    shortTagline: 'Silky weeknight bowls pictured from first simmer to final swirl.',
    description:
      'Fifteen comforting, restaurant-worthy pasta recipes illustrated step by step for calm evening cooking. Designed to stay open on your phone while the pot comes to a boil—no pop-ups, no endless scrolling, just clear visuals from garlic slice to parmesan finish.',
    aboutDetails:
      'Each recipe spans a clean mobile-first spread with illustrated ingredient knolling, exact pan cues, and a printable ink-saving edition included inside the same download.',
    ingredientsNote:
      'Built around everyday pantry staples—good olive oil, dry shapes, garlic, lemons, parmesan, and fresh herbs—with a standard pot, colander, and wide skillet.',
    price: 12,
    recipeCount: 15,
    pageCount: 68,
    theme: 'pink',
    coverImage: '/src/assets/images/pasta_night_cover_1798299222956.jpg',
    coverAlt: 'Illustrated bowl of creamy tomato rigatoni swirled on a fork with basil and cherry tomatoes',
    gradientClass: 'bg-gradient-to-br from-[#F7D9E3] via-[#F2B9CC] to-[#E88CA8]',
    accentTextClass: 'text-[#C23B63]',
    surfaceTintClass: 'bg-[#FDF0F4]',
    specs: {
      time: '15–35 min*',
      servings: '2–4 plates',
      equipment: 'Pot + wide skillet',
    },
    categories: ['Creamy', 'Tomato', 'Pantry'],
    featuredDishes: [
      {
        yieldLabel: 'Serves 4 · 25 min',
        title: 'Blushed Tomato Vodka Rigatoni',
        image: '/src/assets/images/pasta_night_cover_1798299222956.jpg',
      },
      {
        yieldLabel: 'Serves 2 · 20 min',
        title: 'Lemon Butter Capers Linguine',
        image: '/src/assets/images/preview_ingredients_1798299222748.jpg',
      },
      {
        yieldLabel: 'Serves 4 · 30 min',
        title: 'Silky Roasted Garlic Alfredo',
        image: '/src/assets/images/preview_steps_finish_1798299224487.jpg',
      },
    ],
    stepCards: [
      {
        number: '01',
        title: 'Slice & perfume',
        caption: 'Thinly slice garlic and fresh herbs before heating your skillet.',
        image: PREVIEW_IMAGES.stepsEarly,
        objectPosition: 'object-top',
      },
      {
        number: '02',
        title: 'Simmer gently',
        caption: 'Build a glossy blush sauce in one pan while pasta water boils.',
        image: PREVIEW_IMAGES.stepsEarly,
        objectPosition: 'object-center',
      },
      {
        number: '03',
        title: 'Toss & finish',
        caption: 'Emulsify with tongs, finish with grated parmesan, and serve warm.',
        image: PREVIEW_IMAGES.stepsFinish,
        objectPosition: 'object-bottom',
      },
    ],
    spotlightRecipe: {
      title: 'Blushed Tomato Vodka Rigatoni',
      time: '25 min',
      servings: 'Serves 4',
      note: 'Illustrated across 6 clear visual steps with exact pasta water cues.',
    },
    includes: [
      'Full-color phone & tablet PDF (68 pages)',
      'Print-friendly ink-saving edition included',
      'Clickable table of contents by cook time',
      'Visual ingredient flat-lays for every dish',
    ],
    recipes: [
      { number: '01', title: 'Blushed Tomato Vodka Rigatoni', time: '25 min', servings: '4 servings', category: 'Tomato' },
      { number: '02', title: 'Lemon Butter Capers Linguine', time: '20 min', servings: '2 servings', category: 'Pantry' },
      { number: '03', title: 'Brown Butter Sage Pumpkin Gnocchi', time: '25 min', servings: '4 servings', category: 'Creamy' },
      { number: '04', title: 'Silky Roasted Garlic Alfredo', time: '30 min', servings: '4 servings', category: 'Creamy' },
      { number: '05', title: 'Burst Cherry Tomato & Burrata Spaghetti', time: '20 min', servings: '2 servings', category: 'Tomato' },
      { number: '06', title: 'Caramelized Shallot & Thyme Pasta', time: '35 min', servings: '4 servings', category: 'Pantry' },
      { number: '07', title: 'Whipped Ricotta & Pistachio Shells', time: '18 min', servings: '3 servings', category: 'Creamy' },
      { number: '08', title: 'Crispy Prosciutto Pea Fettuccine', time: '22 min', servings: '4 servings', category: 'Creamy' },
      { number: '09', title: 'Spicy Calabrian Chili Penne', time: '20 min', servings: '4 servings', category: 'Tomato' },
      { number: '10', title: 'Wild Mushroom Cream Tagliatelle', time: '30 min', servings: '4 servings', category: 'Creamy' },
      { number: '11', title: 'Artichoke & Preserved Lemon Orzo', time: '25 min', servings: '4 servings', category: 'Pantry' },
      { number: '12', title: 'Roasted Red Pepper Rosé Fusilli', time: '25 min', servings: '4 servings', category: 'Tomato' },
      { number: '13', title: 'Toasted Walnut & Basil Pesto Trofie', time: '15 min', servings: '3 servings', category: 'Pantry' },
      { number: '14', title: 'Slow-Simmered Sunday Marinara', time: '45 min', servings: '6 servings', category: 'Tomato' },
      { number: '15', title: 'One-Pan Creamy Tuscan Conchiglie', time: '28 min', servings: '4 servings', category: 'Creamy' },
    ],
  },
  {
    id: 'protein-made-simple',
    slug: 'protein-made-simple',
    title: 'Protein, Made Simple',
    coverKicker: 'Volume 02',
    shortTagline: 'Everyday high-protein dinners with fresh herbs and effortless pans.',
    description:
      'Fifteen balanced, satisfying mains built around tender chicken, salmon, tofu, and steak—paired with crisp greens and bright sauces. Every recipe shows exact doneness cues and plate ratios visually, turning busy weeknights into dinner you genuinely look forward to.',
    aboutDetails:
      'Designed to take the guesswork out of searing, roasting, and seasoning lean proteins so everything stays juicy and lands on the table at the same time.',
    ingredientsNote:
      'Uses accessible grocery proteins, seasonal greens, bright citrus, and simple yogurt or herb sauces. Requires one sheet pan or oven-safe skillet.',
    price: 14,
    recipeCount: 15,
    pageCount: 74,
    theme: 'plum',
    coverImage: '/src/assets/images/protein_simple_cover_1798299221806.jpg',
    coverAlt: 'Illustrated speckled ceramic plate of herb-crusted sliced chicken, charred lemon, broccolini, and grains',
    gradientClass: 'bg-gradient-to-br from-[#7A3A5A] via-[#5E2843] to-[#4B1E35]',
    accentTextClass: 'text-[#C23B63]',
    surfaceTintClass: 'bg-[#F5EBF0]',
    specs: {
      time: '18–35 min*',
      servings: '2–4 bowls',
      equipment: 'Skillet + sheet pan',
    },
    categories: ['Chicken', 'Seafood', 'Plant & Steak'],
    featuredDishes: [
      {
        yieldLabel: 'Serves 2 · 25 min',
        title: 'Herb-Crusted Chicken & Green Yogurt',
        image: '/src/assets/images/protein_simple_cover_1798299221806.jpg',
      },
      {
        yieldLabel: 'Serves 4 · 22 min',
        title: 'Honey Dijon Sheet-Pan Salmon',
        image: '/src/assets/images/preview_ingredients_1798299222748.jpg',
      },
      {
        yieldLabel: 'Serves 2 · 20 min',
        title: 'Seared Steak Bites & Charred Broccolini',
        image: '/src/assets/images/preview_steps_finish_1798299224487.jpg',
      },
    ],
    stepCards: [
      {
        number: '01',
        title: 'Season evenly',
        caption: 'Pat dry and coat with fresh herbs, olive oil, and citrus zest.',
        image: PREVIEW_IMAGES.stepsEarly,
        objectPosition: 'object-top',
      },
      {
        number: '02',
        title: 'Sear until golden',
        caption: 'Visual color cues show exactly when to flip for juicy results.',
        image: PREVIEW_IMAGES.stepsEarly,
        objectPosition: 'object-center',
      },
      {
        number: '03',
        title: 'Rest & plate',
        caption: 'Slice against the grain over warm grains with chilled herb sauce.',
        image: PREVIEW_IMAGES.stepsFinish,
        objectPosition: 'object-bottom',
      },
    ],
    spotlightRecipe: {
      title: 'Herb-Crusted Chicken & Green Yogurt',
      time: '25 min',
      servings: 'Serves 2',
      note: 'Includes visual pan-heat timing and slicing direction guides.',
    },
    includes: [
      'Full-color phone & tablet PDF (74 pages)',
      'Print-friendly ink-saving edition included',
      'Per-serving protein & prep time overview',
      'Swap suggestions for dairy-free & gluten-free',
    ],
    recipes: [
      { number: '01', title: 'Herb-Crusted Chicken & Green Yogurt', time: '25 min', servings: '2 servings', category: 'Chicken' },
      { number: '02', title: 'Honey Dijon Sheet-Pan Salmon', time: '22 min', servings: '4 servings', category: 'Seafood' },
      { number: '03', title: 'Seared Steak Bites & Charred Broccolini', time: '20 min', servings: '2 servings', category: 'Plant & Steak' },
      { number: '04', title: 'Lemon Dill Greek Chicken Bowls', time: '30 min', servings: '4 servings', category: 'Chicken' },
      { number: '05', title: 'Crispy Sesame Ginger Glazed Tofu', time: '25 min', servings: '3 servings', category: 'Plant & Steak' },
      { number: '06', title: 'Garlic Butter Shrimp & Warm Quinoa', time: '18 min', servings: '2 servings', category: 'Seafood' },
      { number: '07', title: 'Rosemary Turkey Meatballs in Herb Broth', time: '30 min', servings: '4 servings', category: 'Chicken' },
      { number: '08', title: 'Miso Glazed Cod with Bok Choy', time: '22 min', servings: '2 servings', category: 'Seafood' },
      { number: '09', title: 'Paprika Spiced Chickpea & Halloumi Pan', time: '20 min', servings: '3 servings', category: 'Plant & Steak' },
      { number: '10', title: 'Balsamic Fig Chicken Thighs', time: '35 min', servings: '4 servings', category: 'Chicken' },
      { number: '11', title: 'Warm Lentil & Jammy Egg Bistro Salad', time: '25 min', servings: '2 servings', category: 'Plant & Steak' },
      { number: '12', title: 'Pistachio-Crusted Baked Sea Bass', time: '25 min', servings: '2 servings', category: 'Seafood' },
      { number: '13', title: 'Creamy Sun-Dried Tomato Skillet Chicken', time: '28 min', servings: '4 servings', category: 'Chicken' },
      { number: '14', title: 'Spiced Lamb Kofta & Cucumber Labneh', time: '30 min', servings: '4 servings', category: 'Plant & Steak' },
      { number: '15', title: 'Tarragon Mustard Roast Pork Tenderloin', time: '35 min', servings: '4 servings', category: 'Plant & Steak' },
    ],
  },
  {
    id: 'sweet-treats',
    slug: 'sweet-treats',
    title: 'Sweet Treats',
    coverKicker: 'Volume 03',
    shortTagline: 'Tender bakes, berry tartlets, and patisserie charm made doable.',
    description:
      'Fifteen charming desserts inspired by quiet Parisian bakeries—made approachable for a home kitchen. From crisp-shell madeleines to glossy raspberry custard tarts, every fold, whisk, and glaze is pictured clearly so your bake turns out lovely the first time.',
    aboutDetails:
      'Every recipe is measured in both grams and cups and written for modest home-kitchen batch sizes—no commercial stand mixer or pastry school required.',
    ingredientsNote:
      'Butter, eggs, flour, vanilla, seasonal berries, and dark chocolate. Works with a mixing bowl, whisk, spatula, and standard baking tray or tart tin.',
    price: 12,
    recipeCount: 15,
    pageCount: 70,
    theme: 'peach',
    coverImage: '/src/assets/images/sweet_treats_cover_1798299221429.jpg',
    coverAlt: 'Illustrated scalloped plate with a fresh raspberry pistachio tartlet and two golden madeleines',
    gradientClass: 'bg-gradient-to-br from-[#FBE3D3] via-[#F7CEB4] to-[#EEB293]',
    accentTextClass: 'text-[#C23B63]',
    surfaceTintClass: 'bg-[#FDF4EE]',
    specs: {
      time: '15–25 min prep*',
      servings: 'Small batches',
      equipment: 'Bowl + bakeware',
    },
    categories: ['Cookies', 'Bakes', 'Spoonfuls'],
    featuredDishes: [
      {
        yieldLabel: 'Makes 6 tartlets',
        title: 'Raspberry & Pistachio Custard Tartlets',
        image: '/src/assets/images/sweet_treats_cover_1798299221429.jpg',
      },
      {
        yieldLabel: 'Makes 12 cakes',
        title: 'Brown Butter Honey Madeleines',
        image: '/src/assets/images/preview_ingredients_1798299222748.jpg',
      },
      {
        yieldLabel: 'Makes 4 cups',
        title: 'Espresso Tiramisu Glass Cups',
        image: '/src/assets/images/preview_steps_finish_1798299224487.jpg',
      },
    ],
    stepCards: [
      {
        number: '01',
        title: 'Prep & weigh calmly',
        caption: 'Line up room-temperature butter, fruit, and flour before mixing.',
        image: PREVIEW_IMAGES.stepsEarly,
        objectPosition: 'object-top',
      },
      {
        number: '02',
        title: 'Fold, then take a pause',
        caption: 'Visual texture cues show when dough or custard is just right.',
        image: PREVIEW_IMAGES.stepsEarly,
        objectPosition: 'object-center',
      },
      {
        number: '03',
        title: 'Bake, cool & finish',
        caption: 'Dust lightly with sugar, crown with berries, and plate warm.',
        image: PREVIEW_IMAGES.stepsFinish,
        objectPosition: 'object-bottom',
      },
    ],
    spotlightRecipe: {
      title: 'Raspberry & Pistachio Custard Tartlets',
      time: '45 min',
      servings: '6 tartlets',
      note: 'Visual pastry lining and glossy berry glaze steps included.',
    },
    includes: [
      'Full-color phone & tablet PDF (70 pages)',
      'Print-friendly ink-saving edition included',
      'Gram & cup measurements on every page',
      'Illustrated texture cues for batters & doughs',
    ],
    recipes: [
      { number: '01', title: 'Raspberry & Pistachio Custard Tartlets', time: '45 min', servings: '6 tartlets', category: 'Bakes' },
      { number: '02', title: 'Brown Butter Honey Madeleines', time: '30 min', servings: '12 cakes', category: 'Bakes' },
      { number: '03', title: 'Strawberry Mascarpone Pavlova Cloud', time: '55 min', servings: '6 servings', category: 'Spoonfuls' },
      { number: '04', title: 'Vanilla Bean Crème Brûlée for Two', time: '40 min', servings: '2 ramekins', category: 'Spoonfuls' },
      { number: '05', title: 'Salted Dark Chocolate Olive Oil Cake', time: '45 min', servings: '8 slices', category: 'Bakes' },
      { number: '06', title: 'Lemon Curd & Almond Shortbread Bars', time: '35 min', servings: '12 bars', category: 'Cookies' },
      { number: '07', title: 'Warm Peach & Cardamom Galette', time: '50 min', servings: '6 servings', category: 'Bakes' },
      { number: '08', title: 'Rosewater Shortbread Tea Biscuits', time: '28 min', servings: '18 biscuits', category: 'Cookies' },
      { number: '09', title: 'Espresso Tiramisu Glass Cups', time: '25 min', servings: '4 cups', category: 'Spoonfuls' },
      { number: '10', title: 'Cinnamon Pear Upside-Down Cake', time: '50 min', servings: '8 slices', category: 'Bakes' },
      { number: '11', title: 'Whipped White Chocolate Berry Mousse', time: '20 min', servings: '4 servings', category: 'Spoonfuls' },
      { number: '12', title: 'Flaky Brioche Vanilla Sugar Buns', time: '1 hr 15 min', servings: '8 buns', category: 'Bakes' },
      { number: '13', title: 'Toasted Hazelnut Chocolate Financiers', time: '30 min', servings: '12 cakes', category: 'Cookies' },
      { number: '14', title: 'Honeyed Fig & Ricotta Puff Pastry', time: '25 min', servings: '6 servings', category: 'Bakes' },
      { number: '15', title: 'Sea Salt Caramel Chocolate Chunk Cookies', time: '28 min', servings: '14 cookies', category: 'Cookies' },
    ],
  },
];

export const BUNDLE: BundleProduct = {
  id: 'mimette-bundle',
  title: 'The Mimette Bundle',
  subtitle: 'All 3 cookbooks · 45 recipes',
  description:
    'Get Pasta Night, Protein, Made Simple, and Sweet Treats together in one instant download. Every illustrated page, phone PDF, and print-friendly edition included.',
  price: 29,
  originalPrice: 38,
  recipeCount: 45,
  bookCount: 3,
};

export const REVIEWS = [
  {
    name: 'Camille R.',
    book: 'The Mimette Bundle',
    quote: 'I used to save fifty Pinterest pins and order takeout anyway. Having the steps illustrated cleanly on my phone changed weeknights completely.',
  },
  {
    name: 'Hannah L.',
    book: 'Pasta Night',
    quote: 'Every single page feels like opening a little French cookbook—calm, pretty, and actually easy to follow with flour on your hands.',
  },
  {
    name: 'Sofia M.',
    book: 'Sweet Treats',
    quote: 'The visual cues for the tart shell and madeleine batter made baking feel so unintimidating. I printed the ink-saving copy too.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Is this a physical book or a download?',
    answer:
      'Every Mimette cookbook is an instant digital PDF download designed to live right on your phone, tablet, or laptop—no shipping wait and no subscription.',
  },
  {
    question: 'How do I get my cookbook after buying?',
    answer:
      'Right after checkout you receive direct download links on screen and in your inbox, including both the full-color phone edition and the ink-saving print edition.',
  },
  {
    question: 'Can I use it on my phone or print it?',
    answer:
      'Yes to both. Every spread is sized for comfortable portrait reading on a phone propped on your counter, and a clean print-friendly copy is included if you prefer paper.',
  },
  {
    question: 'Can I preview a cookbook before buying?',
    answer:
      'Yes! Enter your email in the free starter ebook section to grab A Little Taste of Mimette, a complimentary mini PDF showcasing our illustrated format. Every full cookbook edition contains 15 complete recipes.',
  },
  {
    question: 'Are the cookbooks suitable for beginners?',
    answer:
      'Absolutely. Each dish is illustrated step by step with visual texture and color cues so you know what your sauce, sear, or batter should look like at every stage.',
  },
  {
    question: 'What do I get in The Mimette Bundle?',
    answer:
      'All three illustrated cookbooks—Pasta Night, Protein, Made Simple, and Sweet Treats—totaling 45 recipes and 212 illustrated pages for $29 instead of $38.',
  },
  {
    question: 'What about dietary needs and nutrition?',
    answer:
      'Each book notes common allergens and includes straightforward swap ideas for dairy-free or gluten-free home cooking where they work naturally.',
  },
];

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Kitchen Notes',
  'Behind the Books',
  'Pantry Tips',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'cooking-from-your-phone',
    slug: 'cooking-from-your-phone',
    title: 'Why we stopped reading long recipe blogs on weeknights',
    category: 'Behind the Books',
    date: 'December 18, 2026',
    readTime: '3 min read',
    excerpt:
      'Pop-ups, auto-playing videos, and scrolling past ten paragraphs just to check one step—here is how designing for a portrait phone screen makes dinner calmer.',
    coverImage: PREVIEW_IMAGES.stepsEarly,
    coverAlt: 'Illustrated cooking preparation steps on warm cream paper',
    relatedBookId: 'pasta-night',
    pullQuote:
      'A good kitchen page should let you glance up with flour on your hands and instantly know what comes next.',
    paragraphs: [
      'Most of us do not cook from heavy hardcover books anymore—we cook from a phone leaning against a jar of olive oil. Yet so many recipes online are still wrapped in cluttered banners, jumping layouts, and tiny grey text that forces you to unlock your screen every ninety seconds.',
      'When we started sketching the very first spread of Mimette, we gave ourselves one quiet rule: every key moment should be understandable visually in two seconds. That is why ingredients sit together on one illustrated flat-lay, and why prep, simmer, and plating are separated into airy, unhurried stages.',
      'The result is a PDF you own forever, with no ads and no algorithms competing for your attention while your garlic is sizzling. Open the page, glance at the pictures, and enjoy the part where dinner actually comes together.',
    ],
  },
  {
    id: 'calm-pantry-basics',
    slug: 'calm-pantry-basics',
    title: 'The 7 pantry staples that make weeknight pasta effortless',
    category: 'Pantry Tips',
    date: 'December 12, 2026',
    readTime: '4 min read',
    excerpt:
      'You do not need a specialty supermarket to eat well on a Tuesday. A tight shelf of dependable jars and fresh citrus carries almost every bowl.',
    coverImage: PREVIEW_IMAGES.ingredients,
    coverAlt: 'Watercolor flat-lay of tomatoes, garlic, basil, olive oil, parmesan, butter, and lemon',
    relatedBookId: 'pasta-night',
    pullQuote:
      'Buying fewer, better everyday ingredients means less waste in the fridge and far more confidence at six o’clock.',
    paragraphs: [
      'Opening the pantry at the end of a long day should feel inspiring, not overwhelming. Instead of collecting twenty half-used specialty sauces, our Pasta Night kitchen revolves around a tiny cast of reliable flavors: quality extra-virgin olive oil, bronze-die dry pasta, whole peeled tomatoes or passata, garlic, salted butter, a firm wedge of parmesan, and bright lemons.',
      'When these seven basics live on your shelf year-round, turning a handful of fresh basil or cherry tomatoes into a glossy sauce becomes second nature. You spend less time hunting for obscure ingredients and more time tasting as you go.',
      'Inside Pasta Night, we map these essentials visually before every dish so you can scan what you already own in seconds before heading to the store.',
    ],
  },
  {
    id: 'balanced-weeknight-plate',
    slug: 'balanced-weeknight-plate',
    title: 'The simple rhythm behind a juicy, stress-free dinner plate',
    category: 'Kitchen Notes',
    date: 'December 5, 2026',
    readTime: '3 min read',
    excerpt:
      'Color, rest time, and one bright finishing sauce matter far more than complicated marinades when cooking chicken, fish, or crisp tofu at home.',
    coverImage: '/src/assets/images/protein_simple_cover_1798299221806.jpg',
    coverAlt: 'Illustrated herb-crusted chicken breast with broccolini and charred lemon',
    relatedBookId: 'protein-made-simple',
    pullQuote:
      'Giving your protein five quiet minutes to rest before slicing changes dinner more than any fancy kitchen gadget.',
    paragraphs: [
      'Overcooked dinners rarely happen because of a bad recipe—they happen because it is hard to describe exact color and texture in plain text alone. Saying “cook until golden” means one thing to a chef and another on a busy Wednesday evening.',
      'In Protein, Made Simple, we lean heavily on visual doneness cues: dry surfaces before searing, steady heat rather than constant poking, a brief rest on the cutting board, and a chilled spoonful of something bright (lemon, herbs, or creamy yogurt) right before serving.',
      'Once that rhythm clicks, dinner stops feeling like a math problem and starts feeling like a cozy little routine you can pull off almost effortlessly.',
    ],
  },
  {
    id: 'small-batch-baking-joy',
    slug: 'small-batch-baking-joy',
    title: 'Why baking in smaller batches makes dessert feel joyful again',
    category: 'Kitchen Notes',
    date: 'November 28, 2026',
    readTime: '3 min read',
    excerpt:
      'Six warm tartlets or two ramekins of custard mean fresh pastry on a Sunday afternoon without leftovers lingering all week.',
    coverImage: '/src/assets/images/sweet_treats_cover_1798299221429.jpg',
    coverAlt: 'Illustrated raspberry pistachio tartlet and golden madeleines on a scalloped plate',
    relatedBookId: 'sweet-treats',
    pullQuote:
      'Small-batch baking turns an ordinary afternoon into a tiny bakery moment—no celebration required.',
    paragraphs: [
      'Classic baking books often assume you are feeding a crowd of twelve. For a quiet evening or a couple of friends over coffee, committing to a towering cake can feel like too much flour, too many dishes, and too many leftovers.',
      'That is why Sweet Treats focuses on modest, charming proportions—tender shell-shaped madeleines, glossy raspberry tartlets, and velvety glass cups that come together with a mixing bowl, a whisk, and a calm hour in the kitchen.',
      'Every measurement is listed in both grams and cups, and every batter texture is pictured right on the page so you can bake with curiosity instead of stress.',
    ],
  },
];
