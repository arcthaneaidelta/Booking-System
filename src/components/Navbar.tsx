import { motion } from 'framer-motion';
import type { AppMode } from '../types';

interface NavbarProps {
  setMode: (mode: AppMode) => void;
  currentMode: AppMode;
}

const Navbar = ({ setMode, currentMode }: NavbarProps) => {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      padding: '1.5rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 100,
      mixBlendMode: 'difference' // Cool effect for premium feel
    }}>
      <div 
        onClick={() => setMode('landing')}
        style={{ 
          fontFamily: 'var(--font-display)', 
          fontWeight: 700, 
          fontSize: '1.25rem',
          cursor: 'pointer',
          color: 'white' // Because of difference blend mode
        }}
      >
        LUXE.
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
        <NavItem label="Experience" onClick={() => setMode('landing')} active={currentMode === 'landing'} />
        <NavItem label="Services" onClick={() => {}} active={false} />
        <NavItem label="Admin" onClick={() => setMode('admin')} active={currentMode === 'admin'} />
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setMode('booking')}
          style={{
            backgroundColor: 'white',
            color: 'black',
            border: 'none',
            padding: '0.6rem 1.25rem',
            borderRadius: '2rem',
            fontFamily: 'var(--font-sans)',
            fontWeight: 500,
            fontSize: '0.875rem',
            cursor: 'pointer'
          }}
        >
          Book Now
        </motion.button>
      </div>
    </nav>
  );
};

const NavItem = ({ label, onClick, active }: { label: string, onClick: () => void, active: boolean }) => (
  <motion.span
    onClick={onClick}
    whileHover={{ y: -2 }}
    style={{
      fontSize: '0.875rem',
      fontWeight: 500,
      color: active ? 'white' : 'rgba(255,255,255,0.6)',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      position: 'relative'
    }}
  >
    {label}
  </motion.span>
);

export default Navbar;
