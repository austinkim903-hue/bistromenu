const drinks = [
  { name: "Tusker Lager", tag: "Popular" },
  { name: "Heineken", tag: "Import" },
  { name: "Smirnoff Ice", tag: "Favourite" },
  { name: "Coca-Cola", tag: "Classic" },
  { name: "Fanta Orange", tag: "Refreshing" },
  { name: "Mojito", tag: "Cocktail" },
];

const DrinksHighlight = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-card">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Ice Cold</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-4">
            Popular Drinks
          </h2>
          <div className="section-divider" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 max-w-4xl mx-auto">
          {drinks.map((drink, i) => (
            <div
              key={i}
              className="bg-muted/50 rounded-sm p-5 text-center group hover:bg-muted transition-colors duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-display text-sm font-medium text-foreground mb-1">{drink.name}</h3>
              <span className="font-body text-[10px] tracking-widest uppercase text-primary/70">{drink.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DrinksHighlight;
