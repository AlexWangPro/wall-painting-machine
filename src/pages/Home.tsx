import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Specs from '../components/Specs';
import Features from '../components/Features';
import Advantages from '../components/Advantages';
import ROICalculator from '../components/ROICalculator';
import FAQ from '../components/FAQ';
import InquiryForm from '../components/InquiryForm';
import Footer from '../components/Footer';

export default function Home() {
  const { i18n } = useTranslation();
  const lang = i18n.language.split('-')[0];

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F9FAFB] font-sans overflow-x-hidden selection:bg-blue-500/30">
      <Helmet htmlAttributes={{ lang }}>
        <title>Automatic Wall Painting Machine | 3D Vertical Wall Printer</title>
        <meta name="description" content="Global leading guide and technical analysis center for vertical wall painting machines and 3D wall printers. Calculate ROI instantly." />
        
        {/* Hreflang setup for internationalization SEO */}
        <link rel="alternate" hrefLang="en" href="https://wallpaintingmachine.com/" />
        <link rel="alternate" hrefLang="es" href="https://wallpaintingmachine.com/?lng=es" />
        <link rel="alternate" hrefLang="fr" href="https://wallpaintingmachine.com/?lng=fr" />
        <link rel="alternate" hrefLang="de" href="https://wallpaintingmachine.com/?lng=de" />
        <link rel="alternate" hrefLang="it" href="https://wallpaintingmachine.com/?lng=it" />
        <link rel="alternate" hrefLang="pt" href="https://wallpaintingmachine.com/?lng=pt" />
        <link rel="alternate" hrefLang="ru" href="https://wallpaintingmachine.com/?lng=ru" />
        <link rel="alternate" hrefLang="ja" href="https://wallpaintingmachine.com/?lng=ja" />
        <link rel="alternate" hrefLang="ko" href="https://wallpaintingmachine.com/?lng=ko" />
        <link rel="alternate" hrefLang="ar" href="https://wallpaintingmachine.com/?lng=ar" />
        <link rel="alternate" hrefLang="x-default" href="https://wallpaintingmachine.com/" />
      </Helmet>

      <Header />
      
      <main>
        <Hero />
        <Specs />
        <Features />
        <ROICalculator />
        <Advantages />
        <FAQ />
        <InquiryForm />
      </main>

      <Footer />
    </div>
  );
}
