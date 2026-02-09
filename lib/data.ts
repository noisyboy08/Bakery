/* ─── Shared Product & Menu Data ─── */

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  longDescription?: string;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  ingredients?: string[];
  allergens?: string[];
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  image?: string;
  badge?: string;
}

export interface MenuCategory {
  icon: string;
  label: string;
  items: MenuItem[];
}

/* ─── Products ─── */
export const products: Product[] = [
  {
    id: 1,
    slug: "chocolate-cupcakes",
    name: "Chocolate Cupcakes",
    category: "Cupcakes",
    price: 249,
    originalPrice: 299,
    description: "Rich chocolate cupcakes topped with creamy chocolate buttercream frosting.",
    longDescription: "Indulge in our signature chocolate cupcakes, made with premium Dutch cocoa and topped with silky chocolate buttercream frosting. Each cupcake is baked fresh daily and decorated by hand. Perfect for birthdays, celebrations, or a sweet treat any day of the week.",
    image: "/img/Cupcakes.png",
    rating: 4.8,
    reviews: 124,
    badge: "Bestseller",
    ingredients: ["Premium Dutch Cocoa", "Butter", "Free-range Eggs", "Vanilla Extract", "Flour", "Sugar"],
    allergens: ["Gluten", "Dairy", "Eggs"],
  },
  {
    id: 2,
    slug: "peanut-cookies",
    name: "Peanut Cookies",
    category: "Cookies",
    price: 199,
    originalPrice: 249,
    description: "Crunchy peanut cookies with a buttery, melt-in-your-mouth texture.",
    longDescription: "Our classic peanut cookies are a fan favorite! Made with roasted peanuts and real butter, these cookies deliver the perfect balance of sweet and salty. Baked until golden brown with a satisfying crunch on the outside and chewy center.",
    image: "/img/Peanut Cookies.png",
    rating: 4.6,
    reviews: 89,
    badge: "Popular",
    ingredients: ["Roasted Peanuts", "Butter", "Brown Sugar", "Eggs", "Flour", "Baking Soda"],
    allergens: ["Gluten", "Nuts", "Dairy", "Eggs"],
  },
  {
    id: 3,
    slug: "glazed-doughnuts",
    name: "Glazed Doughnuts",
    category: "Doughnuts",
    price: 179,
    description: "Fluffy, light doughnuts with a sweet glaze coating.",
    longDescription: "Our glazed doughnuts are light, airy, and coated in a perfectly sweet glaze that melts on your tongue. Made from a time-tested recipe, each doughnut is hand-shaped and fried to golden perfection before being dipped in our signature sugar glaze.",
    image: "/img/donuts.png",
    rating: 4.7,
    reviews: 156,
    badge: "Fan Favorite",
    ingredients: ["Flour", "Yeast", "Sugar", "Butter", "Milk", "Vanilla"],
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: 4,
    slug: "biscuit-dough",
    name: "Biscuit Dough",
    category: "Biscuits",
    price: 149,
    description: "Fresh, ready-to-bake biscuit dough for homemade treats.",
    longDescription: "Take the bakery home with you! Our ready-to-bake biscuit dough lets you enjoy fresh-baked biscuits in the comfort of your kitchen. Simply slice, bake, and enjoy warm, flaky biscuits in minutes. Perfect for breakfast or as a side to any meal.",
    image: "/img/biscuit dough.png",
    rating: 4.5,
    reviews: 67,
    ingredients: ["Flour", "Butter", "Buttermilk", "Salt", "Baking Powder"],
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: 5,
    slug: "strawberry-cake",
    name: "Strawberry Layer Cake",
    category: "Cakes",
    price: 899,
    originalPrice: 999,
    description: "A stunning three-layer strawberry cake with fresh cream filling.",
    longDescription: "Our show-stopping strawberry layer cake features three tiers of moist vanilla sponge layered with fresh strawberry compote and whipped cream frosting. Decorated with fresh strawberries and edible flowers, it's the perfect centerpiece for any celebration.",
    image: "/img/hero section cake .png",
    rating: 4.9,
    reviews: 203,
    badge: "Premium",
    ingredients: ["Fresh Strawberries", "Vanilla Sponge", "Whipped Cream", "Sugar", "Eggs", "Butter"],
    allergens: ["Gluten", "Dairy", "Eggs"],
  },
  {
    id: 6,
    slug: "ice-cream-cake",
    name: "Ice Cream Cake",
    category: "Cakes",
    price: 749,
    description: "A heavenly blend of cake and ice cream — the best of both worlds.",
    longDescription: "Can't decide between cake and ice cream? Have both! Our ice cream cake features layers of rich chocolate cake alternating with creamy vanilla ice cream, topped with whipped cream and chocolate drizzle. Must be kept frozen until serving.",
    image: "/img/ice cream cake .png",
    rating: 4.7,
    reviews: 91,
    badge: "Seasonal",
    ingredients: ["Chocolate Cake", "Vanilla Ice Cream", "Whipped Cream", "Chocolate Drizzle"],
    allergens: ["Gluten", "Dairy", "Eggs"],
  },
  {
    id: 7,
    slug: "jam-bucket",
    name: "Artisan Fruit Jam",
    category: "Spreads",
    price: 299,
    description: "Small-batch artisan fruit jam made with seasonal berries.",
    longDescription: "Our artisan fruit jam is made in small batches using only the freshest seasonal berries and pure cane sugar. No artificial preservatives or colors — just real fruit flavor in every spoonful. Perfect on toast, biscuits, or as a filling for pastries.",
    image: "/img/jam buket.png",
    rating: 4.4,
    reviews: 45,
    ingredients: ["Seasonal Berries", "Cane Sugar", "Lemon Juice", "Pectin"],
    allergens: [],
  },
  {
    id: 8,
    slug: "vanilla-cupcakes",
    name: "Vanilla Cupcakes",
    category: "Cupcakes",
    price: 229,
    description: "Classic vanilla cupcakes with a swirl of vanilla buttercream.",
    longDescription: "Our vanilla cupcakes are the definition of classic baking perfection. Made with real vanilla bean and topped with a generous swirl of vanilla buttercream, these cupcakes are simple, elegant, and utterly delicious.",
    image: "/img/Cupcakes.png",
    rating: 4.6,
    reviews: 78,
    ingredients: ["Vanilla Bean", "Butter", "Eggs", "Flour", "Sugar", "Milk"],
    allergens: ["Gluten", "Dairy", "Eggs"],
  },
  {
    id: 9,
    slug: "chocolate-chip-cookies",
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    price: 219,
    originalPrice: 259,
    description: "Classic chocolate chip cookies loaded with premium chocolate chips.",
    longDescription: "These classic chocolate chip cookies are loaded with premium chocolate chips and baked to golden perfection. Crispy on the edges, chewy in the center — exactly how a chocolate chip cookie should be. Pairs perfectly with a cold glass of milk.",
    image: "/img/Peanut Cookies.png",
    rating: 4.8,
    reviews: 167,
    badge: "Bestseller",
    ingredients: ["Chocolate Chips", "Butter", "Brown Sugar", "Eggs", "Flour", "Vanilla"],
    allergens: ["Gluten", "Dairy", "Eggs", "Soy"],
  },
  {
    id: 10,
    slug: "cinnamon-rolls",
    name: "Cinnamon Rolls",
    category: "Pastries",
    price: 279,
    description: "Warm, gooey cinnamon rolls with cream cheese frosting.",
    longDescription: "Our freshly baked cinnamon rolls are swirled with cinnamon-sugar filling and topped with a generous drizzle of cream cheese frosting. Served warm from the oven, they're the ultimate comfort food. Available fresh every morning!",
    image: "/img/biscuit dough.png",
    rating: 4.9,
    reviews: 198,
    badge: "Morning Pick",
    ingredients: ["Flour", "Cinnamon", "Brown Sugar", "Cream Cheese", "Butter", "Yeast"],
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: 11,
    slug: "assorted-doughnuts",
    name: "Assorted Doughnuts Box",
    category: "Doughnuts",
    price: 499,
    originalPrice: 599,
    description: "A box of 6 assorted doughnuts in various flavors.",
    longDescription: "Can't pick just one? Our assorted doughnuts box includes 6 of our best flavors — glazed, chocolate, strawberry, maple, blueberry, and cinnamon sugar. Perfect for sharing at the office, parties, or just because!",
    image: "/img/donuts.png",
    rating: 4.7,
    reviews: 134,
    badge: "Value Pack",
    ingredients: ["Flour", "Yeast", "Sugar", "Various Toppings", "Butter", "Milk"],
    allergens: ["Gluten", "Dairy", "Nuts"],
  },
  {
    id: 12,
    slug: "sourdough-bread",
    name: "Sourdough Bread",
    category: "Breads",
    price: 189,
    description: "Traditional sourdough bread with a crispy crust and tangy flavor.",
    longDescription: "Our sourdough bread is made using a 50-year-old starter culture, giving it that distinctive tangy flavor and chewy texture. The crust is beautifully crispy while the inside remains soft and airy. Perfect for sandwiches, toast, or simply with butter.",
    image: "/img/biscuit dough.png",
    rating: 4.8,
    reviews: 211,
    badge: "Artisan",
    ingredients: ["Flour", "Sourdough Starter", "Water", "Salt"],
    allergens: ["Gluten"],
  },
];

export const categories = [
  "All",
  "Cupcakes",
  "Cookies",
  "Cakes",
  "Doughnuts",
  "Pastries",
  "Biscuits",
  "Breads",
  "Spreads",
];

/* ─── Full Menu ─── */
export const menuData: MenuCategory[] = [
  {
    icon: "🥖",
    label: "Appetizers & Breads",
    items: [
      { name: "Garlic Bread Basket", description: "Freshly baked garlic bread with herb butter", price: 149, badge: "Popular" },
      { name: "Cheese Breadsticks", description: "Crunchy breadsticks filled with mozzarella", price: 179 },
      { name: "Bruschetta Trio", description: "Three-flavor bruschetta on sourdough", price: 199 },
      { name: "Soup & Bread Bowl", description: "Creamy tomato soup in a bread bowl", price: 249, badge: "Chef's Pick" },
    ],
  },
  {
    icon: "🍽️",
    label: "Main Courses",
    items: [
      { name: "Baked Pasta Gratin", description: "Pasta baked with three cheeses and herbs", price: 349 },
      { name: "Quiche Lorraine", description: "Classic French quiche with bacon and cheese", price: 299, badge: "Bestseller" },
      { name: "Chicken Pot Pie", description: "Flaky pastry crust with creamy chicken filling", price: 379 },
      { name: "Veggie Wellington", description: "Mushroom and spinach wrapped in puff pastry", price: 329 },
    ],
  },
  {
    icon: "🍰",
    label: "Desserts",
    items: [
      { name: "Chocolate Lava Cake", description: "Warm chocolate cake with molten center", price: 279, badge: "Must Try" },
      { name: "Tiramisu", description: "Classic Italian coffee-flavored dessert", price: 249 },
      { name: "Crème Brûlée", description: "Vanilla custard with caramelized sugar top", price: 229 },
      { name: "Fruit Tart", description: "Buttery tart shell with pastry cream and fresh fruits", price: 259 },
    ],
  },
  {
    icon: "☕",
    label: "Beverages",
    items: [
      { name: "Cappuccino", description: "Rich espresso with steamed milk foam", price: 149 },
      { name: "Hot Chocolate", description: "Creamy hot chocolate with whipped cream", price: 129, badge: "Kids Love" },
      { name: "Chai Latte", description: "Spiced tea with steamed milk", price: 139 },
      { name: "Fresh Juice", description: "Seasonal fresh-pressed fruit juice", price: 119 },
    ],
  },
  {
    icon: "🍪",
    label: "Seasonal Sweets",
    items: [
      { name: "Pumpkin Pie", description: "Spiced pumpkin filling in a flaky crust", price: 299 },
      { name: "Gingerbread Cookies", description: "Decorated gingerbread men and women", price: 199, badge: "Limited" },
      { name: "Yule Log Cake", description: "Chocolate Swiss roll decorated as a log", price: 599 },
      { name: "Mince Pies", description: "Traditional holiday mince pies", price: 179 },
    ],
  },
  {
    icon: "🥤",
    label: "Cold Drinks",
    items: [
      { name: "Iced Coffee", description: "Cold brew coffee over ice", price: 159 },
      { name: "Strawberry Smoothie", description: "Fresh strawberry and yogurt blend", price: 179, badge: "Refreshing" },
      { name: "Lemonade", description: "Freshly squeezed lemonade with mint", price: 99 },
      { name: "Mango Lassi", description: "Creamy mango yogurt drink", price: 139 },
    ],
  },
];

/* ─── Time slots for booking ─── */
export const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
  "9:00 PM",
];
