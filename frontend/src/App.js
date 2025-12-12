import React from "react";
import "./App.css";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { BookingPreview } from "@/components/BookingPreview";
import { ServicesSection } from "@/components/ServicesSection";
import { StylistsSection } from "@/components/StylistsSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { BranchesSection } from "@/components/BranchesSection";
import { GallerySection } from "@/components/GallerySection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div className="App font-sans antialiased">
      <Header />
      <main>
        <HeroSection />
        <BookingPreview />
        <ServicesSection />
        <StylistsSection />
        <GallerySection />
        <ReviewsSection />
        <WhyChooseSection />
        <BranchesSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
