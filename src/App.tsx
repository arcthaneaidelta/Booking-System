import { useState, useEffect, useLayoutEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Components (We'll create these next)
import Loader from './components/Loader';
import Landing from './sections/landing/Landing';
import BookingFlow from './sections/booking/BookingFlow';
import AdminDashboard from './sections/admin/AdminDashboard';
import Navbar from './components/Navbar';

import type { AppMode } from './types';

function App() {
  const [mode, setMode] = useState<AppMode>('loader');
  
  // Initialization of smooth scroll
  useLayoutEffect(() => {
    if (mode === 'landing') {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    }
  }, [mode]);

  useEffect(() => {
    // Basic pre-loader simulation
    if (mode === 'loader') {
      const timer = setTimeout(() => {
        setMode('landing');
      }, 4000); // Cinematic duration
      return () => clearTimeout(timer);
    }
  }, [mode]);

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {mode === 'loader' && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1, ease: [0.43, 0.13, 0.23, 0.96] } }}
          >
            <Loader />
          </motion.div>
        )}

        {mode !== 'loader' && (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {mode !== 'admin' && <Navbar setMode={setMode} currentMode={mode} />}
            
            <main>
              {mode === 'landing' && <Landing onStartBooking={() => setMode('booking')} />}
              {mode === 'booking' && <BookingFlow onCancel={() => setMode('landing')} />}
              {mode === 'admin' && <AdminDashboard onExit={() => setMode('landing')} />}
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
