const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-gradient-dark">
      <div className="container max-w-3xl text-center">
        <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Our Story</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-4 text-foreground">
          Welcome to Bay Bistro
        </h2>
        <div className="section-divider mb-8" />
        <p className="font-body text-muted-foreground leading-relaxed text-base sm:text-lg font-light">
          Nestled in the heart of Hombay town, Bay Bistro is your neighborhood bar and grill 
          where the steaks are perfectly charred, the beers are ice-cold, and the vibes are 
          always right. Whether you're catching up with friends over cocktails or enjoying a 
          laid-back weekend meal, we've got the food, drinks, and atmosphere to make every 
          visit memorable.
        </p>
      </div>
    </section>
  );
};

export default About;
