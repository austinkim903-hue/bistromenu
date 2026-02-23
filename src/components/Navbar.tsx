const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/30">
      <div className="container flex items-center justify-between h-16">
        <a href="#home" className="font-display text-xl font-bold text-gradient-gold">
          Bay Bistro
        </a>
        <div className="hidden sm:flex items-center gap-8">
          {["About", "Menu"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
