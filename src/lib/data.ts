export type Category = "Burgers" | "Pizza" | "Pasta" | "Indian Cuisine" | "Chinese" | "Desserts" | "Beverages" | "Combos";

export type Dish = {
  id: string;
  name: string;
  desc: string;
  price: number;
  veg: boolean;
  cat: Category;
  image: string;
  ingredients: string[];
  tag?: "Bestseller" | "Popular";
  rating: number;
  time: number;
  available?: boolean;
};

export const CATEGORIES: { name: Category; image: string; line: string }[] = [
  { name: "Burgers", image: "b-orange", line: "Toasted brioche, smashed patties and house pickles" },
  { name: "Pizza", image: "p-wood", line: "Slow-proofed dough blistered in a wood oven" },
  { name: "Pasta", image: "a-carbonara", line: "Rolled each morning and finished in the pan" },
  { name: "Indian Cuisine", image: "i-paneer", line: "Whole spices, copper handis and tandoor breads" },
  { name: "Chinese", image: "c-chowmein", line: "Wok-fired noodles, fried rice and dumplings" },
  { name: "Desserts", image: "d-cheesecake", line: "Warm cakes and chilled pastry" },
  { name: "Beverages", image: "v-citrus", line: "Pressed fruit, cold brew and mint coolers" },
  { name: "Combos", image: "k-feast", line: "Complete meals put together by the kitchen" },
];

type D = [string, string, string, number, boolean, Category, string, string, ("Bestseller" | "Popular" | undefined)?, number?];
const raw: D[] = [
  ["truffle", "Truffle Mushroom Burger", "Sautéed wild mushrooms, truffle aioli and aged cheddar on sesame brioche.", 449, false, "Burgers", "b-truffle", "Brioche bun|Smoked patty|Wild mushrooms|Truffle aioli|Cheddar|Caramelised onion", "Bestseller", 4.9],
  ["pizza", "Classic Italian Pizza", "San Marzano tomato, fior di latte and torn basil on a blistered crust.", 549, true, "Pizza", "p-classic", "Wood-fired dough|San Marzano tomato|Mozzarella|Basil|Olive oil", "Bestseller", 4.8],
  ["alfredo", "Creamy Alfredo Pasta", "Hand-cut fettuccine and chicken folded through butter, cream and aged parmesan.", 479, false, "Pasta", "a-alfredo", "Fresh fettuccine|Chicken|Cream|Butter|Parmesan|Garlic|Black pepper", "Popular", 4.7],
  ["wings", "Crispy Chicken Wings", "Double-fried wings glazed with smoked paprika and served with garlic dip.", 389, false, "Burgers", "wings", "Chicken wings|Buttermilk|Smoked paprika|Garlic dip", "Bestseller", 4.8],
  ["fries", "Peri Peri Fries", "Skin-on fries tossed in house peri peri masala with a tangy tomato dip.", 199, true, "Burgers", "fries", "Idaho potatoes|Peri peri chilli|Garlic|Sea salt", "Popular", 4.6],
  ["lava", "Chocolate Lava Cake", "Dark Belgian cocoa sponge with a molten centre, dusted with sugar.", 279, true, "Desserts", "lava", "Dark chocolate|Butter|Flour|Sugar|Vanilla", "Bestseller", 4.9],
  ["stack", "Savora Fire Stack", "Our hero build: two smashed patties, cheddar, fried egg and chilli jam.", 529, false, "Burgers", "hero", "Brioche bun|Double patty|Cheddar|Fried egg|Chilli jam", "Bestseller", 4.9],
  ["smoke", "Smokehouse Burger", "Crisp bacon, melted cheese and pickled greens over a char-grilled patty.", 479, false, "Burgers", "b-smoke", "Brioche bun|Bacon|Cheddar|Lettuce|Smoked mayo", undefined, 4.7],
  ["double", "Double Cheddar Smash", "Thin crispy-edged patties layered with cheddar and pepper mayo.", 499, false, "Burgers", "b-double", "Potato bun|Double patty|Cheddar|Pepper mayo", "Popular", 4.7],
  ["baconmelt", "Caramel Bacon Melt", "Crisp bacon, caramelised onion and melted cheese on a toasted bun.", 469, false, "Burgers", "b-orange", "Brioche bun|Bacon|Caramelised onion|Cheese|House mayo", undefined, 4.6],
  ["pepperoni", "Pepperoni Inferno", "Cupped pepperoni, olives and chilli honey over mozzarella.", 629, false, "Pizza", "p-pepperoni", "Dough|Pepperoni|Mozzarella|Olives|Chilli honey", "Popular", 4.8],
  ["margherita", "Farmhouse Margherita", "Slow-roasted tomato sauce and fresh mozzarella with olive oil.", 499, true, "Pizza", "p-wood", "Dough|Tomato|Mozzarella|Basil", undefined, 4.7],
  ["pollo", "Pollo Roast Pizza", "Herb-roasted chicken, red onion and parsley on a golden base.", 599, false, "Pizza", "p-chicken", "Dough|Roast chicken|Red onion|Mozzarella|Parsley", undefined, 4.6],
  ["carbonara", "Spaghetti Carbonara", "Silky egg yolk, pecorino and crisp pancetta tossed off the heat.", 529, false, "Pasta", "a-carbonara", "Spaghetti|Egg yolk|Pecorino|Pancetta|Pepper", "Popular", 4.7],
  ["penne", "Garlic Penne", "Penne in a roasted garlic cream with parmesan and parsley.", 439, true, "Pasta", "a-penne", "Penne|Cream|Roasted garlic|Parmesan|Parsley", undefined, 4.5],
  ["tuscan", "Creamy Herb Spaghetti", "Spaghetti in a light parmesan cream finished with fresh herbs.", 449, true, "Pasta", "a-chicken", "Spaghetti|Parmesan|Cream|Garlic|Parsley", undefined, 4.6],
  ["thali", "Savora Royal Thali", "Puri, lachha paratha, seasonal sabzi, dal, rice and raita.", 649, true, "Indian Cuisine", "i-thali", "Puri|Paratha|Dal|Seasonal sabzi|Basmati rice|Raita", "Bestseller", 4.8],
  ["butter", "Old Delhi Butter Chicken", "Tandoor-charred chicken simmered in a buttery tomato makhani.", 549, false, "Indian Cuisine", "i-butter", "Chicken|Tomato|Butter|Cashew|Fenugreek", "Popular", 4.8],
  ["paneer", "Paneer Tikka Masala", "Charred paneer and peppers in a spiced onion-tomato gravy.", 459, true, "Indian Cuisine", "i-paneer", "Paneer|Bell pepper|Tomato|Cream|Garam masala", undefined, 4.6],
  ["biryani", "Dum Chicken Biryani", "Saffron basmati sealed and slow-cooked over spiced chicken.", 499, false, "Indian Cuisine", "i-biryani", "Basmati rice|Chicken|Saffron|Mint|Fried onion", "Popular", 4.8],
  ["hakka", "Wok Hakka Noodles", "Springy noodles tossed over high flame with crunchy peppers.", 329, true, "Chinese", "c-noodles", "Noodles|Cabbage|Bell pepper|Soy|Sesame", "Popular", 4.6],
  ["chowmein", "Chicken Chow Mein", "Shredded chicken and greens in a dark garlic-soy glaze.", 399, false, "Chinese", "c-chowmein", "Egg noodles|Chicken|Bok choy|Soy|Garlic", undefined, 4.6],
  ["rice", "Burnt Garlic Fried Rice", "Wok-smoked rice with golden garlic, scallion and carrot.", 319, true, "Chinese", "c-rice", "Rice|Burnt garlic|Scallion|Carrot", undefined, 4.5],
  ["dumpling", "Steamed Bao Dumplings", "Hand-pleated parcels with a ginger-scallion filling.", 349, true, "Chinese", "c-dumpling", "Wheat wrapper|Cabbage|Ginger|Scallion|Mushroom", "Popular", 4.7],
  ["cheesecake", "Berry Cheesecake", "Baked vanilla cheesecake on a biscuit base with berry compote.", 319, true, "Desserts", "d-cheesecake", "Cream cheese|Biscuit|Vanilla|Mixed berries", undefined, 4.7],
  ["tiramisu", "Classic Tiramisu", "Espresso-soaked sponge layered with mascarpone and cocoa.", 339, true, "Desserts", "d-tiramisu", "Mascarpone|Espresso|Savoiardi|Cocoa", "Popular", 4.8],
  ["tart", "Citrus Orchard Tart", "Butter pastry filled with lemon curd and seasonal fruit.", 299, true, "Desserts", "d-pastry", "Butter pastry|Lemon curd|Seasonal fruit", undefined, 4.5],
  ["mango", "Alphonso Mango Cooler", "Ripe Alphonso mango blended cold with lime.", 229, true, "Beverages", "v-mango", "Alphonso mango|Lime|Mint", "Popular", 4.8],
  ["citrus", "Pressed Citrus Trio", "Orange, grapefruit and lemon pressed to order.", 189, true, "Beverages", "v-citrus", "Orange|Grapefruit|Lemon", undefined, 4.5],
  ["coffee", "Iced Café Latte", "Double espresso poured over cold milk and ice.", 219, true, "Beverages", "v-coffee", "Espresso|Milk|Ice", undefined, 4.6],
  ["mojito", "Virgin Mint Mojito", "Muddled mint and lime topped with sparkling soda.", 179, true, "Beverages", "v-mojito", "Mint|Lime|Cane sugar|Soda", undefined, 4.6],
  ["combo", "Stack and Fries Meal", "Fire Stack burger, peri peri fries and a chilled drink.", 699, false, "Combos", "k-combo", "Fire Stack|Peri peri fries|Cola", "Bestseller", 4.8],
  ["family", "Family Table Feast", "Two pizzas, two pastas, fries and lava cakes for four.", 1899, true, "Combos", "k-family", "2 pizzas|2 pastas|Fries|4 lava cakes", "Popular", 4.8],
  ["weekend", "Weekend Pasta Party", "Three pastas to share with garlic bread and citrus coolers.", 1199, true, "Combos", "k-weekend", "3 pastas|Garlic bread|Citrus coolers", undefined, 4.7],
  ["makhani", "Makhani and Naan Box", "Butter chicken with two tandoor naans and onion salad.", 649, false, "Combos", "k-feast", "Butter chicken|Naan|Onion salad", undefined, 4.7],
];

export const DISHES: Dish[] = raw.map(([id, name, desc, price, veg, cat, image, ing, tag, rating = 4.6], i) => ({
  id, name, desc, price, veg, cat, image, ingredients: ing.split("|"), tag, rating, time: 15 + (i % 5) * 5, available: true,
}));

export const SIGNATURE = ["truffle", "pizza", "alfredo", "wings", "fries", "lava"];

export type Option = { name: string; price: number };
export function optionsFor(d: Dish) {
  const drink = d.cat === "Beverages";
  const sweet = d.cat === "Desserts";
  return {
    sizes: d.cat === "Pizza"
      ? [{ name: "10 inch", price: 0 }, { name: "12 inch", price: 150 }, { name: "14 inch", price: 280 }]
      : [{ name: "Regular", price: 0 }, { name: "Large", price: 90 }],
    custom: drink ? ["No ice", "Less sugar", "Oat milk"] : sweet ? ["Warm", "Less sugar", "No sugar dusting"] : ["Mild", "Extra spicy", "No onion", "No garlic"],
    addons: (drink
      ? [["Espresso shot", 60], ["Chia seeds", 30], ["Whipped cream", 40]]
      : sweet
        ? [["Vanilla ice cream", 70], ["Chocolate sauce", 40], ["Candied nuts", 50]]
        : [["Extra cheese", 60], ["Garlic dip", 35], ["Side salad", 80], ["Peri peri fries", 149]])
      .map(([name, price]) => ({ name: name as string, price: price as number })),
  };
}

export type Coupon = { code: string; title: string; kind: "pct" | "flat" | "ship"; value: number; min: number; active: boolean };
export const COUPONS: Coupon[] = [
  { code: "FIRSTBITE", title: "Free delivery on your first order", kind: "ship", value: 100, min: 0, active: true },
  { code: "SAVORA15", title: "15% off orders above ₹599", kind: "pct", value: 15, min: 599, active: true },
  { code: "WEEKEND100", title: "₹100 off orders above ₹799", kind: "flat", value: 100, min: 799, active: true },
  { code: "FAMILY20", title: "20% off orders above ₹1,499", kind: "pct", value: 20, min: 1499, active: true },
];

export const LOCATIONS = [
  { id: "bandra", name: "Savora Bandra", city: "Mumbai", addr: "14 Chapel Road, Bandra West", phone: "+91 22 4000 1120", image: "interior", hours: "11 am to 11 pm" },
  { id: "indira", name: "Savora Indiranagar", city: "Bengaluru", addr: "82 100 Feet Road, Indiranagar", phone: "+91 80 4000 2230", image: "loc-2", hours: "11 am to 11:30 pm" },
  { id: "khan", name: "Savora Khan Market", city: "New Delhi", addr: "27 Middle Lane, Khan Market", phone: "+91 11 4000 3340", image: "loc-3", hours: "12 pm to 11 pm" },
];

export type Kitchen = { id: string; name: string; cuisine: Category[]; image: string; rating: number; eta: number; tagline: string; offer?: string };
export const KITCHENS: Kitchen[] = [
  { id: "grill", name: "Savora Grill House", cuisine: ["Burgers", "Combos", "Beverages"], image: "b-smoke", rating: 4.8, eta: 22, tagline: "Smashed burgers, wings and loaded fries", offer: "15% off" },
  { id: "forno", name: "Savora Forno", cuisine: ["Pizza", "Pasta", "Desserts"], image: "g-6", rating: 4.7, eta: 28, tagline: "Wood-fired pizza and fresh pasta" },
  { id: "mahal", name: "Savora Spice Room", cuisine: ["Indian Cuisine", "Beverages", "Desserts"], image: "g-5", rating: 4.9, eta: 30, tagline: "Thalis, curries and dum biryani", offer: "₹100 off" },
  { id: "wok", name: "Savora Wok Bar", cuisine: ["Chinese", "Beverages"], image: "kitchen", rating: 4.5, eta: 20, tagline: "Flame-tossed noodles and bao" },
  { id: "sweet", name: "Savora Patisserie", cuisine: ["Desserts", "Beverages"], image: "g-7", rating: 4.6, eta: 18, tagline: "Cakes, tarts and cold brew" },
  { id: "table", name: "Savora Table", cuisine: ["Combos", "Pizza", "Pasta", "Burgers"], image: "dining", rating: 4.4, eta: 35, tagline: "Sharing plates and family meals", offer: "20% off" },
];

export const REVIEWS = [
  { name: "Ananya Rao", stars: 5, dish: "truffle", text: "The truffle burger arrived hot and the brioche held up through the ride. I have ordered it three Fridays in a row." },
  { name: "Karan Mehta", stars: 5, dish: "biryani", text: "The biryani rice was separate and fragrant, and the chicken was tender all the way through." },
  { name: "Priya Nair", stars: 4, dish: "lava", text: "Ordered the lava cake with a family feast. The centre was still molten when we opened the box." },
  { name: "Rohan Shah", stars: 5, dish: "pizza", text: "Proper charred crust and a bright tomato sauce. The best pizza delivery I have had in Bandra." },
];

export const STAGES = ["Order confirmed", "Restaurant preparing", "Ready for pickup", "Out for delivery", "Delivered"] as const;

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
