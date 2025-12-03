// src/pages/HomePage.jsx
import React, { useState } from 'react';
import Header from '../components/header/Header';
import HeroBanner from '../components/hero/HeroBanner';
import CategoriesRow from '../components/categories/CategoriesRow';
import ProductGrid from '../components/products/ProductGrid';
import Footer from '../components/footer/Footer';
import FeatureCollections from '../components/features/FeatureCollections';
import InfoSection from '../components/footer/InfoSection';
import CustomerReviews from '../components/reviews/CustomerReviews';
import LoginModal from '../LoginModal';

const HomePage = () => {
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState(null);

  return (
    <div className="min-h-screen flex flex-col">

      <Header onLoginClick={() => setLoginOpen(true)} user={user} />

      <main className="flex-grow">
        <HeroBanner />
        <FeatureCollections />
        <ProductGrid />
        <CategoriesRow />
        <CustomerReviews />
        <InfoSection />
      </main>

      <Footer />
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLoginSuccess={(googleUser) => {
          setUser(googleUser);
          setLoginOpen(false);
        }}
      />
    </div>
  );
};

export default HomePage;
