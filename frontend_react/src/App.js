import React from 'react';
import { MotionConfig } from 'framer-motion';

import { About, Footer, Header, Illustration, Skills, Teaching, Work } from './container';
import { LightboxProvider, Navbar, NavigationDots, SocialMedia } from './components';
import './App.scss';

const App = () => (
  <MotionConfig reducedMotion="user">
    <LightboxProvider>
      <div className="app">
        <Navbar />
        <SocialMedia />
        <NavigationDots />
        <main>
          <Header />
          <Teaching />
          <About />
          <Illustration />
          <Work />
          <Skills />
          <Footer />
        </main>
      </div>
    </LightboxProvider>
  </MotionConfig>
);

export default App;
