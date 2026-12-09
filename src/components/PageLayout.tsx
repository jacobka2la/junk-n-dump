import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PageLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">{children}</main>
      <Footer />
      <div className="fixed bottom-0 inset-x-0 z-40 flex md:hidden bg-background border-t border-border p-2 gap-2"><a href="tel:+12483879026" className="flex-1 text-center rounded-lg bg-primary text-primary-foreground py-3 font-semibold">Call now</a><a href="/get-a-quote" className="flex-1 text-center rounded-lg border border-primary py-3 font-semibold">Free quote</a></div>
    </div>
  );
};

export default PageLayout;
