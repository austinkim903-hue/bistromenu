import { useState } from "react";

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

interface Category {
  id: string;
  label: string;
  items: MenuItem[];
}

const categories: Category[] = [
  {
    id: "grilled",
    label: "Grilled Dishes",
    items: [
      { name: "Smoky Ribeye Steak", description: "300g prime cut, herb butter, roasted potatoes", price: "1,800" },
      { name: "BBQ Chicken Wings", description: "Flame-grilled wings tossed in house BBQ sauce", price: "850" },
      { name: "Grilled Lamb Chops", description: "Tender chops with rosemary jus and greens", price: "2,200" },
      { name: "Bay Burger", description: "Double beef patty, cheddar, caramelized onions, brioche bun", price: "1,100" },
      { name: "Grilled Tilapia", description: "Whole fish with lemon-herb marinade and ugali", price: "1,200" },
      { name: "Pork Ribs", description: "Slow-cooked ribs glazed in smoky bourbon sauce", price: "1,600" },
    ],
  },
  {
    id: "snacks",
    label: "Snacks & Sides",
    items: [
      { name: "Loaded Fries", description: "Crispy fries topped with cheese, bacon & jalapeños", price: "550" },
      { name: "Onion Rings", description: "Beer-battered and golden fried", price: "400" },
      { name: "Garlic Bread", description: "Toasted with herb butter and parmesan", price: "350" },
      { name: "Chicken Samosas", description: "Spiced minced chicken in a crispy pastry", price: "450" },
      { name: "Coleslaw", description: "Fresh creamy house-made coleslaw", price: "200" },
      { name: "Sweet Potato Wedges", description: "Seasoned and oven-roasted", price: "400" },
    ],
  },
  {
    id: "cocktails",
    label: "Cocktails",
    items: [
      { name: "Bay Sunset", description: "Vodka, mango juice, grenadine & lime", price: "750" },
      { name: "Mojito", description: "Classic rum, mint, lime & soda", price: "700" },
      { name: "Piña Colada", description: "Rum blended with coconut cream & pineapple", price: "800" },
      { name: "Whisky Sour", description: "Bourbon, fresh lemon, egg white foam", price: "850" },
      { name: "Espresso Martini", description: "Vodka, coffee liqueur, fresh espresso shot", price: "900" },
    ],
  },
  {
    id: "beers",
    label: "Beers",
    items: [
      { name: "Tusker Lager", description: "Kenya's finest, ice-cold 500ml", price: "350" },
      { name: "Tusker Malt", description: "Premium malt lager 500ml", price: "400" },
      { name: "Heineken", description: "Imported premium lager 330ml", price: "450" },
      { name: "Guinness", description: "Rich and creamy stout 500ml", price: "400" },
      { name: "White Cap", description: "Light and refreshing lager 500ml", price: "350" },
    ],
  },
  {
    id: "soft",
    label: "Soft Drinks",
    items: [
      { name: "Coca-Cola", description: "Classic 300ml bottle", price: "150" },
      { name: "Fanta Orange", description: "Sparkling citrus 300ml", price: "150" },
      { name: "Smirnoff Ice", description: "Premium malt beverage 300ml", price: "400" },
      { name: "Fresh Juice", description: "Mango, passion, or watermelon", price: "350" },
      { name: "Water", description: "Still or sparkling 500ml", price: "100" },
    ],
  },
];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("grilled");
  const active = categories.find((c) => c.id === activeCategory)!;

  return (
    <section id="menu" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">What We Serve</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-4">Our Menu</h2>
          <div className="section-divider" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`font-body text-xs sm:text-sm tracking-wider uppercase px-4 py-2 rounded-sm transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="max-w-3xl mx-auto space-y-1 animate-fade-in" key={activeCategory}>
          {active.items.map((item, i) => (
            <div
              key={i}
              className="flex items-start justify-between gap-4 py-5 border-b border-border/50 group"
            >
              <div className="flex-1">
                <h3 className="font-display text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                  {item.name}
                </h3>
                <p className="font-body text-sm text-muted-foreground mt-1 font-light">
                  {item.description}
                </p>
              </div>
              <span className="font-display text-lg text-primary font-semibold whitespace-nowrap">
                KES {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
