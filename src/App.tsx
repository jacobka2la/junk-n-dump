import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Services from "./pages/Services";
import HowItWorks from "./pages/HowItWorks";
import WhyChooseUs from "./pages/WhyChooseUs";
import GetAQuote from "./pages/GetAQuote";
import NotFound from "./pages/NotFound";
import ServiceGuide, { guides } from "./pages/ServiceGuide";

const queryClient = new QueryClient();

const pageSEO: Record<string, [string, string]> = {
  "/": ["Junk Removal & Property Cleanouts in Metro Detroit | Junk N Dump", "Insured junk removal and full house, apartment, basement and garage cleanouts in Oakland and Macomb counties, Michigan. Request a free estimate."],
  "/services": ["Junk Removal & Cleanout Services | Junk N Dump Michigan", "Full property and apartment cleanouts, furniture and appliance removal, garage and basement cleanouts in Oakland and Macomb counties."],
  "/how-it-works": ["How Our Junk Removal Works | Junk N Dump", "Learn how to request a free junk removal estimate, schedule your pickup and have our insured crew handle the hauling."],
  "/why-choose-us": ["Local Insured Junk Removal | Junk N Dump", "Learn about our locally owned junk removal and property cleanout service in Metro Detroit, Michigan."],
  "/get-a-quote": ["Free Junk Removal Estimate | Junk N Dump Michigan", "Request a free estimate for junk removal or property cleanouts in Oakland and Macomb counties."]
};

function PageSEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const guide = guides.find(g => "/" + g.slug === pathname);
    const entry = pageSEO[pathname] ?? (guide ? [guide.title + " in Metro Detroit | Junk N Dump", guide.description + " Serving Oakland and Macomb counties, Michigan."] : undefined);
    if (!entry) return;
    document.title = entry[0];
    document.querySelector('meta[name="description"]')?.setAttribute("content", entry[1]);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", entry[0]);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", entry[1]);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://www.junkndumpmi.com" + pathname;
    return () => { canonical?.remove(); };
  }, [pathname]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <PageSEO />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/why-choose-us" element={<WhyChooseUs />} />
          <Route path="/get-a-quote" element={<GetAQuote />} />
          <Route path="/:slug" element={<ServiceGuide />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
