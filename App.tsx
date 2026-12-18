/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutGallerySection } from './components/AboutGallerySection';
import { FloatingQuickOrder } from './components/FloatingQuickOrder';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { QuickInfoBar } from './components/QuickInfoBar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1715]">
      <Navbar />
      <main>
        <HeroSection />
        <QuickInfoBar />
        <MenuSection />
        <AboutGallerySection />
        <LocationSection />
      </main>
      <Footer />
      <FloatingQuickOrder />
    </div>
  );
}
