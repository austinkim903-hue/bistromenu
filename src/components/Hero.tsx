import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Bay Bistro bar and grill ambiance"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-6 animate-fade-in-up">
        <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">
          Bar & Grill · Hombay
        </p>
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold mb-6 text-gradient-gold">
          Bay Bistro
        </h1>
        <p className="font-body text-foreground/80 text-lg sm:text-xl max-w-md mx-auto mb-10 font-light">
          Great Food. Cold Drinks. Good Vibes.
        </p>
        <a
          href="#menu"
          className="inline-block bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase px-8 py-4 rounded-sm hover:bg-gold-light transition-colors duration-300"
        >
          View Menu
        </a>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
