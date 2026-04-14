import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/Button';

interface BookingFlowProps {
  onCancel: () => void;
}

const BookingFlow = ({ onCancel }: BookingFlowProps) => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    service: '',
    vehicleType: '',
    date: '',
    time: ''
  });

  const totalSteps = 4;

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--bg-primary)',
      padding: '120px 24px 60px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* Progress Bar */}
      <div style={{ width: '100%', maxWidth: '600px', marginBottom: '4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} style={{ 
              fontSize: '0.75rem', 
              fontWeight: 600, 
              color: i <= step ? 'var(--text-primary)' : 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em'
            }}>
              Step {i}
            </div>
          ))}
        </div>
        <div style={{ width: '100%', height: '2px', backgroundColor: 'var(--border)', position: 'relative' }}>
          <motion.div
            initial={false}
            animate={{ width: `${(step / totalSteps) * 100}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{ position: 'absolute', top: 0, left: 0, height: '100%', backgroundColor: 'var(--text-primary)' }}
          />
        </div>
      </div>

      <div style={{ width: '100%', maxWidth: '800px' }}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <StepWrapper key="step1">
              <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Select Service</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <ServiceCard 
                  title="Essential Detail" 
                  price="$199" 
                  active={bookingData.service === 'Essential Detail'}
                  onClick={() => setBookingData({ ...bookingData, service: 'Essential Detail' })} 
                />
                <ServiceCard 
                  title="Luxe Interior" 
                  price="$299" 
                  active={bookingData.service === 'Luxe Interior'}
                  onClick={() => setBookingData({ ...bookingData, service: 'Luxe Interior' })} 
                />
                <ServiceCard 
                  title="Ceramic Pro" 
                  price="$899" 
                  active={bookingData.service === 'Ceramic Pro'}
                  onClick={() => setBookingData({ ...bookingData, service: 'Ceramic Pro' })} 
                />
              </div>
            </StepWrapper>
          )}

          {step === 2 && (
            <StepWrapper key="step2">
              <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Vehicle Details</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div className="flex flex-col gap-4">
                  <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Vehicle Type</label>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Chip active={bookingData.vehicleType === 'Sedan'} onClick={() => setBookingData({...bookingData, vehicleType: 'Sedan'})}>Sedan</Chip>
                    <Chip active={bookingData.vehicleType === 'SUV'} onClick={() => setBookingData({...bookingData, vehicleType: 'SUV'})}>SUV / Truck</Chip>
                    <Chip active={bookingData.vehicleType === 'Sports'} onClick={() => setBookingData({...bookingData, vehicleType: 'Sports'})}>Sports Car</Chip>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Vehicle Make & Model</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Porsche 911 Carrera" 
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1rem',
                      outline: 'none',
                      transition: 'border-color 0.2s'
                    }}
                  />
                </div>
              </div>
            </StepWrapper>
          )}

          {step === 3 && (
            <StepWrapper key="step3">
              <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Scheduling</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                <div>
                  <h4 style={{ marginBottom: '1.5rem' }}>Select Date</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem' }}>
                    {[...Array(31)].map((_, i) => (
                      <div 
                        key={i} 
                        onClick={() => setBookingData({...bookingData, date: `April ${i+1}`})}
                        style={{
                          aspectRatio: '1',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.875rem',
                          borderRadius: '50%',
                          cursor: 'pointer',
                          backgroundColor: bookingData.date === `April ${i+1}` ? 'var(--text-primary)' : 'transparent',
                          color: bookingData.date === `April ${i+1}` ? 'white' : 'inherit',
                          border: '1px solid var(--border)'
                        }}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                   <h4 style={{ marginBottom: '1.5rem' }}>Available Slots</h4>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                     {['09:00 AM', '11:00 AM', '01:30 PM', '04:00 PM'].map(time => (
                       <Chip 
                        key={time} 
                        style={{ width: '100%', padding: '1rem' }}
                        active={bookingData.time === time}
                        onClick={() => setBookingData({...bookingData, time})}
                       >
                         {time}
                       </Chip>
                     ))}
                   </div>
                </div>
              </div>
            </StepWrapper>
          )}

          {step === 4 && (
            <StepWrapper key="step4">
              <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Final Summary</h2>
              <div style={{ 
                backgroundColor: 'var(--bg-secondary)', 
                padding: '2.5rem', 
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                   <span style={{ color: 'var(--text-secondary)' }}>Selected Service</span>
                   <span style={{ fontWeight: 600 }}>{bookingData.service || 'Not Selected'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                   <span style={{ color: 'var(--text-secondary)' }}>Vehicle</span>
                   <span style={{ fontWeight: 600 }}>{bookingData.vehicleType || 'Not Selected'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                   <span style={{ color: 'var(--text-secondary)' }}>Date & Time</span>
                   <span style={{ fontWeight: 600 }}>{bookingData.date} at {bookingData.time}</span>
                </div>
                <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '2rem 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem' }}>
                   <span style={{ fontWeight: 700 }}>Total</span>
                   <span style={{ fontWeight: 700 }}>{bookingData.service === 'Ceramic Pro' ? '$899.00' : '$199.00'}</span>
                </div>
              </div>
              
              <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                 <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                   By confirming, you agree to our Terms of Service and Cancellation Policy.
                 </p>
                 <Button style={{ width: '100%', padding: '1.25rem' }} onClick={() => alert('Booking Confirmed! (Demo Signature)')}>
                   Complete Secure Booking
                 </Button>
              </div>
            </StepWrapper>
          )}
        </AnimatePresence>

        <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Button variant="ghost" onClick={step === 1 ? onCancel : prevStep}>
            {step === 1 ? 'Cancel' : 'Back'}
          </Button>
          {step < totalSteps && (
            <Button onClick={nextStep} style={{ padding: '0.75rem 2.5rem' }}>
              Next Step
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

const StepWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
  >
    {children}
  </motion.div>
);

const ServiceCard = ({ title, price, active, onClick }: any) => (
  <motion.div
    onClick={onClick}
    whileHover={{ y: -5 }}
    style={{
      padding: '2rem',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid',
      borderColor: active ? 'var(--text-primary)' : 'var(--border)',
      backgroundColor: active ? 'rgba(0,0,0,0.02)' : 'transparent',
      cursor: 'pointer',
      textAlign: 'center',
      transition: 'all 0.3s ease'
    }}
  >
    <h3 style={{ marginBottom: '0.5rem' }}>{title}</h3>
    <p style={{ fontWeight: 700, fontSize: '1.25rem' }}>{price}</p>
  </motion.div>
);

const Chip = ({ children, active, onClick, style }: any) => (
  <motion.div
    onClick={onClick}
    whileTap={{ scale: 0.95 }}
    style={{
      padding: '0.75rem 1.5rem',
      borderRadius: '2rem',
      border: '1px solid',
      borderColor: active ? 'var(--text-primary)' : 'var(--border)',
      backgroundColor: active ? 'var(--text-primary)' : 'transparent',
      color: active ? 'white' : 'var(--text-primary)',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: 500,
      textAlign: 'center',
      ...style
    }}
  >
    {children}
  </motion.div>
);

export default BookingFlow;
