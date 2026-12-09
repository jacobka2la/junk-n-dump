import { GuideLinks } from "./ServiceGuide";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Truck, Clock3, MessageSquare, MapPinned, ShieldCheck, Recycle, House, Wrench } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import heroImage from "@/assets/junk-removal-hero.jpg";
import patternBg from "@/assets/pattern-bg.jpg";

const coreValues = [
  { icon: Truck, title: "Reliable Hauling", description: "We show up ready to load, haul, and clear out junk without wasting your whole day." },
  { icon: Clock3, title: "Fast Response", description: "Same-day availability and quick communication help you get the junk gone when you need it gone." },
  { icon: MessageSquare, title: "Easy Estimates", description: "Send us a quick description of what you need removed and we’ll get back to you with a clear estimate." },
  { icon: MapPinned, title: "Local Service", description: "We focus on Oakland and Macomb County, so you are working with a crew that actually knows the area." },
];

const credibilityItems = [
  { icon: House, title: "Full House Cleanouts" },
  { icon: Wrench, title: "Apartment Cleanouts" },
  { icon: ShieldCheck, title: "Insured Crew" },
  { icon: Recycle, title: "Responsible Disposal" },
];

const Home = () => {
  return (
    <PageLayout>
      <section className="relative overflow-hidden min-h-[85vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Junk removal crew loading furniture into a truck" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/65 to-background" />
        </div>
        <div className="relative section-container text-center py-28 md:py-40 lg:py-48">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <span className="badge-accent mb-6 inline-block">Locally Owned • Insured • Free Estimates</span>
            <h1 className="font-heading max-w-5xl mx-auto mb-6 text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-none tracking-tight text-foreground">
              Full Property Cleanouts & Junk Removal in Metro Detroit
            </h1>
            <p className="text-body-lg max-w-3xl mx-auto mb-10">
              From entire houses and apartments to packed basements and garages, Junk N Dump LLC handles complete property cleanouts across Oakland and Macomb County. Our insured crew takes care of the heavy lifting, hauling, and disposal. We also provide convenient furniture and appliance removal, yard waste hauling, and everyday junk pickups.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to="/services" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-dark transition-colors duration-200 shadow-lg">
                Explore Our Services
              </Link>
              <Link to="/get-a-quote" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-200">
                Get a Free Quote
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {credibilityItems.map((item, index) => (
                <motion.div key={item.title} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }} className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 mb-3 rounded-full bg-primary-light/50 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground/80">{item.title}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="section-container text-center">
          <AnimatedSection>
            <span className="badge-accent mb-4 inline-block">Our Services</span>
            <h2 className="heading-section mb-4">From Full Cleanouts to Single-Item Pickups</h2>
            <p className="text-body-lg max-w-3xl mx-auto mb-10">Whether you need an entire property emptied or just a few bulky items removed, we handle the heavy lifting.</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Full House Cleanouts", description: "Unwanted furniture, appliances, boxes, and household contents throughout the home." },
              { title: "Apartment Cleanouts", description: "Clear out rental units after move-outs and prepare them for the next occupant." },
              { title: "Basement & Garage Cleanouts", description: "Remove accumulated clutter and bulky items from packed storage spaces." },
              { title: "Property Management", description: "Single-unit and multi-unit cleanout requests for landlords and apartment communities." },
              { title: "Furniture & Appliance Removal", description: "Couches, mattresses, refrigerators, washers, dryers, and other bulky items." },
              { title: "General Junk Removal", description: "Everyday clutter, yard waste, hot tubs, and other unwanted items." },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.08}>
                <div className="card-elevated h-full">
                  <h3 className="heading-card mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <Link to="/get-a-quote" className="inline-flex mt-8 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary-dark">Get a Free Estimate</Link>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="section-container text-center max-w-4xl">
          <AnimatedSection>
            <span className="badge-accent mb-4 inline-block">About Junk N Dump</span>
            <h2 className="heading-section mb-8">Who We Are</h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="text-body mb-6">
              Junk N Dump LLC is a locally owned and insured junk removal company. From single-item pickups to full house and apartment cleanouts, we handle the heavy lifting, hauling, and disposal so you can focus on what comes next.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <p className="text-body mb-6">
              Based in West Bloomfield, Michigan, we serve Oakland and Macomb counties with fast, reliable junk removal and full property cleanouts. From pickup to proper disposal, we take care of the entire process so you can enjoy a clean, stress-free space.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-body">
              We carry general liability insurance and work with residential customers, landlords, and property managers on everything from individual pickups to larger property cleanouts. If you want a free estimate and same-day availability when possible, Junk N Dump is built for exactly that.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-muted">
        <div className="section-container text-center">
          <AnimatedSection>
            <span className="badge-accent mb-4 inline-block">Why People Call Us</span>
            <h2 className="heading-section mb-12">What Sets Us Apart</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <AnimatedSection key={value.title} delay={0.1 + index * 0.08}>
                <div className="card-elevated text-center h-full">
                  <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-primary-light flex items-center justify-center">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="heading-card mb-3">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={patternBg} alt="" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="relative section-container text-center max-w-3xl">
          <AnimatedSection>
            <h2 className="heading-section mb-6">Need a Cleanout or Junk Pickup?</h2>
            <p className="text-body-lg mb-8">
              Send over a few details and we will get back to you with a free estimate. Same-day service is available when scheduling allows.
            </p>
            <Link to="/get-a-quote" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary-dark transition-colors duration-200 shadow-lg">
              Request a Free Quote
            </Link>
          </AnimatedSection>
        </div>
      </section>
    <GuideLinks />
    </PageLayout>
  );
};

export default Home;
