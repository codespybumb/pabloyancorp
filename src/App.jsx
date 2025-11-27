import React from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/ThemeProvider';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Vision from '@/components/Vision';
import FutureOfMarketing from '@/components/FutureOfMarketing';
import Method from '@/components/Method';
import SuccessLibrary from '@/components/SuccessLibrary';
import CaseStudies from '@/components/CaseStudies';
import MyStory from '@/components/MyStory';
import Philosophy from '@/components/Philosophy';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <ThemeProvider>
      <Helmet>
        <title>Pablo Yan - Performance Marketing Architect</title>
        <meta name="description" content="I build performance engines. My craft blends psychology, creative systems, data engineering and paid media. I transform brands through mechanisms — not guesswork." />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
        <Header />
        <main>
          <Hero />
          <Vision />
          <FutureOfMarketing />
          <Method />
          <SuccessLibrary />
          <CaseStudies />
          <MyStory />
          <Philosophy />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;