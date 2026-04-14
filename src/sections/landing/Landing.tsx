import React from 'react';
import Hero from './Hero';
import Services from './Services';
import { motion } from 'framer-motion';

interface LandingProps {
  onStartBooking: () => void;
}

const Landing = ({ onStartBooking }: LandingProps) => {
  return (
    <div className="landing-page">
      <Hero onStartBooking={onStartBooking} />
      
      <section id="services-section" style={{ padding: '8rem 0', backgroundColor: 'var(--bg-primary)' }}>
        <Services />
      </section>

      {/* How it Works - Minimal Timeline */}
      <section style={{ padding: '8rem 0', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '5rem' }}
          >
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Sophisticated Simplicity</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              We've refined the booking process to match the precision of our services.
            </p>
          </motion.div>

          <div className="flex gap-8 justify-between">
            <Step number="01" title="Select Service" description="Choose from our curated menu of premium detailing packages." />
            <Step number="02" title="Vehicle Specs" description="Tell us about your vehicle to ensure specialized care." />
            <Step number="03" title="Preferred Slot" description="Pick a date and time that fits your schedule perfectly." />
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section style={{ padding: '8rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Transparent Precision</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '4rem' }}>Pricing starts from $199 with real-time estimation.</p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            style={{
              display: 'inline-block',
              padding: '4rem 6rem',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              cursor: 'pointer'
            }}
            onClick={onStartBooking}
          >
            <span style={{ fontSize: '1rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Experience the difference</span>
            <h3 style={{ fontSize: '3rem', marginTop: '1rem' }}>Start Booking</h3>
          </motion.div>
        </div>
      </section>
      
      <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>© 2026 LUXE Detailing. All rights reserved.</p>
      </footer>
    </div>
  );
};

const Step = ({ number, title, description }: { number: string, title: string, description: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    style={{ flex: 1 }}
  >
    <div style={{ fontSize: '3rem', fontWeight: 700, opacity: 0.1, marginBottom: '-1rem' }}>{number}</div>
    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem' }}>{description}</p>
  </motion.div>
);

export default Landing;
