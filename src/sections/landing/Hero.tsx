import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../../components/Button';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onStartBooking: () => void;
}

const Hero = ({ onStartBooking }: HeroProps) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect on background
      gsap.to(bgRef.current, {
        y: 100,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // Content reveal
      gsap.from(contentRef.current, {
        opacity: 0,
        y: 50,
        duration: 1.5,
        ease: "power4.out",
        delay: 0.2
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef}
      style={{
        height: '100vh',
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '80px',
        backgroundColor: '#050505' // Dark base for Hero section
      }}
    >
      {/* Background Image with Overlay */}
      <div 
        ref={bgRef}
        style={{
          position: 'absolute',
          top: '-10%',
          left: 0,
          width: '100%',
          height: '120%',
          backgroundImage: 'url("/assets/hero.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center right', 
          opacity: 0.8, // Ensure it's visible
          zIndex: 0
        }}
      >
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to right, #050505 20%, transparent 80%)' // Dark edge fade
        }} />
      </div>

      <div className="container" ref={contentRef} style={{ zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div style={{ maxWidth: '600px' }}>
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{ 
              fontSize: '0.875rem', 
              fontWeight: 600, 
              color: 'rgba(255,255,255,0.6)', 
              textTransform: 'uppercase', 
              letterSpacing: '0.2em',
              display: 'block',
              marginBottom: '1.5rem'
            }}
          >
            Aesthetic Auto Care
          </motion.span>
          
          <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '2rem', color: 'white' }}>
            Premium Car Detailing <br />
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>Experience</span>
          </h1>

          <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.5)', marginBottom: '3rem', maxWidth: '480px' }}>
            Elevating automotive maintenance to an art form. Book your bespoke detailing experience in under 60 seconds.
          </p>

          <div style={{ display: 'flex' }}>
            <Button 
              onClick={onStartBooking} 
              style={{ padding: '1.25rem 3.5rem', fontSize: '1.125rem', backgroundColor: 'white', color: 'black', borderRadius: 'var(--radius-md)' }}
            >
              Start Experience
            </Button>
          </div>
        </div>

        {/* Floating Mock Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{
            width: '380px',
            height: '480px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)', // Very transparent white
            backdropFilter: 'blur(30px)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
            padding: '2.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            color: 'white' // All text in widget is now white
          }}
        >
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                ✨
              </div>
              <div style={{ display: 'flex', gap: '4px' }}>
                {[1, 2, 3, 4, 5].map(i => <div key={i} style={{ width: '12px', height: '2px', backgroundColor: i === 1 ? 'white' : 'rgba(255,255,255,0.2)' }} />)}
              </div>
            </div>
            
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'white' }}>Select Service</h3>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)' }}>Choose a package to begin.</p>
            
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <MockItem label="Essential Detail" active />
              <MockItem label="Luxe Interior" />
              <MockItem label="Ceramic Protection" />
            </div>
          </div>

          <div style={{ 
            width: '100%',
            paddingTop: '1.5rem', 
            borderTop: '1px solid rgba(255,255,255,0.1)', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-end',
            marginBottom: '0.25rem'
          }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
               <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Starting from</span>
               <span style={{ fontWeight: 700, fontSize: '1.125rem', color: 'white' }}>$199.00</span>
             </div>
             <motion.div 
               whileHover={{ x: 5 }}
               style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'white', color: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', cursor: 'pointer' }}
             >
              →
             </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Blur Element */}
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '400px',
        height: '400px',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        filter: 'blur(80px)',
        borderRadius: '50%',
        zIndex: -1
      }} />
    </section>
  );
};

const MockItem = ({ label, active }: { label: string, active?: boolean }) => (
  <div style={{
    padding: '1rem',
    borderRadius: 'var(--radius-md)',
    border: '1px solid',
    borderColor: active ? 'white' : 'rgba(255,255,255,0.1)',
    backgroundColor: active ? 'rgba(255,255,255,0.05)' : 'transparent',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    color: active ? 'white' : 'rgba(255,255,255,0.7)'
  }}>
    <span style={{ fontSize: '0.925rem', fontWeight: active ? 600 : 400 }}>{label}</span>
    {active && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'white' }} />}
  </div>
);

export default Hero;
