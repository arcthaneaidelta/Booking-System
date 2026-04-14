import { motion } from 'framer-motion';

const services = [
  {
    title: 'Essential Interior',
    description: 'Deep cleaning, leather conditioning, and vacuuming to restore that new-car sensation.',
    price: '$199',
    image: '/assets/interior.png'
  },
  {
    title: 'Signature Exterior',
    description: 'Dual-action machine polish, clay bar treatment, and high-gloss wax finish.',
    price: '$299',
    image: '/assets/exterior.png'
  },
  {
    title: 'Ceramic Protection',
    description: 'Multi-year nano-ceramic coating for ultimate gloss and hydrophobic properties.',
    price: '$899',
    image: '/assets/ceramic.png'
  }
];

const Services = () => {
  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Our Expertise</span>
        <h2 style={{ fontSize: '3rem', marginTop: '1rem' }}>Curated Maintenance</h2>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} index={index} />
        ))}
      </div>
    </div>
  );
};

const ServiceCard = ({ title, description, price, image, index }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    whileHover={{ y: -10 }}
    style={{
      backgroundColor: 'var(--bg-primary)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      border: '1px solid var(--border)',
      transition: 'box-shadow 0.3s ease',
      cursor: 'pointer'
    }}
  >
    <div style={{ position: 'relative', height: '280px', overflow: 'hidden' }}>
      <motion.img 
        src={image} 
        alt={title}
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.6 }}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div style={{
        position: 'absolute',
        top: '1.5rem',
        right: '1.5rem',
        padding: '0.5rem 1rem',
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: '2rem',
        fontSize: '0.875rem',
        fontWeight: 600,
        backdropFilter: 'blur(4px)'
      }}>
        {price}
      </div>
    </div>
    
    <div style={{ padding: '2rem' }}>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '2rem' }}>
        {description}
      </p>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>
        View Inclusion Details <span style={{ fontSize: '1.25rem' }}>→</span>
      </div>
    </div>
  </motion.div>
);

export default Services;
