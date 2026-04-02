import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ComingSoonPage() {
  return (
    <>
      <Navbar />
      <main
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '160px 24px 96px',
          background: 'var(--bg-light)',
          color: 'var(--text-dark)',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(3rem, 10vw, 7rem)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          cooming soon
        </h1>
      </main>
      <Footer />
    </>
  );
}
