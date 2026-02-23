import { MapPin, Phone, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Get In Touch</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-4">Find Us</h2>
          <div className="section-divider" />
        </div>

        <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto text-center">
          <div className="space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-lg font-medium text-foreground">Location</h3>
            <p className="font-body text-sm text-muted-foreground font-light">
              Westlands, Nairobi<br />Kenya
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <Phone className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-lg font-medium text-foreground">Call Us</h3>
            <p className="font-body text-sm text-muted-foreground font-light">
              +254 700 123 456
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-display text-lg font-medium text-foreground">Hours</h3>
            <p className="font-body text-sm text-muted-foreground font-light">
              Mon – Thu: 11am – 11pm<br />
              Fri – Sun: 11am – 1am
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
