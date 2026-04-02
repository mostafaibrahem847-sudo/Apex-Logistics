import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Freight Shipping | Apex Logistics',
  description:
    'Apex freight shipping delivers high-value cargo across air, sea, and land with precision routing, resilient control, and global execution.',
};

const transportVectors = [
  {
    label: 'Air Freight',
    copy: 'Expedited movement for time-sensitive cargo, priority material, and critical replenishment lanes.',
  },
  {
    label: 'Ocean Freight',
    copy: 'Reliable intercontinental shipping with port coordination, customs support, and scalable container planning.',
  },
  {
    label: 'Land Transport',
    copy: 'Regional and cross-border coverage through vetted carriers, secure handling, and route resilience.',
  },
];

const routeMetrics = [
  { value: '150+', label: 'Global lanes active' },
  { value: '99.8%', label: 'On-time fulfillment' },
  { value: '24/7', label: 'Mission control support' },
];

const routeSignals = [
  { left: '18%', top: '38%' },
  { left: '34%', top: '52%' },
  { left: '56%', top: '36%' },
  { left: '72%', top: '58%' },
  { left: '84%', top: '28%' },
];

export default function FreightShippingPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroImage} aria-hidden="true" />
          <div className={styles.heroShade} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.heroContent}>
              <span className="section-label">Core Capability 01</span>
              <h1 className={styles.title}>
                Freight
                <span>Shipping</span>
              </h1>
              <p className={styles.heroCopy}>
                Precision-engineered global transport solutions. We move high-value assets
                across international borders with absolute reliability and total visibility.
              </p>

              <div className={styles.heroActions}>
                <a href="#request-quote" className="btn btn-accent">
                  <span>Explore Routes</span>
                </a>
                <a href="#transport-vectors" className="btn btn-light">
                  <span>View Network</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.metricsSection}>
          <div className={styles.container}>
            <div className={styles.metricsGrid}>
              {routeMetrics.map((metric) => (
                <article key={metric.label} className={styles.metricCard}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="transport-vectors" className={styles.vectorsSection}>
          <div className={styles.container}>
            <div className={styles.vectorsGrid}>
              <div className={styles.vectorsPanel}>
                <span className={styles.kicker}>Transport Vectors</span>
                <div className={styles.vectorList}>
                  {transportVectors.map((vector, index) => (
                    <article key={vector.label} className={styles.vectorItem}>
                      <span className={styles.vectorIcon}>{String(index + 1).padStart(2, '0')}</span>
                      <div>
                        <h2>{vector.label}</h2>
                        <p>{vector.copy}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <aside className={styles.networkPanel} aria-label="Freight network panel">
                <div className={styles.networkCanvas}>
                  <div className={styles.networkOrbit} />
                  {routeSignals.map((signal, index) => (
                    <span
                      key={`${signal.left}-${signal.top}`}
                      className={styles.networkSignal}
                      style={{
                        left: signal.left,
                        top: signal.top,
                        animationDelay: `${index * 0.2}s`,
                      }}
                    />
                  ))}
                </div>

                <div className={styles.networkCard}>
                  <span>Network Transit Set</span>
                  <strong>72</strong>
                  <small>Route windows under active control</small>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="request-quote" className={styles.quoteSection}>
          <div className={styles.container}>
            <div className={styles.quoteShell}>
              <span className={styles.kicker}>Request A Freight Quote</span>
              <form className={styles.form}>
                <label>
                  Origin
                  <input type="text" placeholder="City or Port Code" />
                </label>

                <label>
                  Destination
                  <input type="text" placeholder="City or Port Code" />
                </label>

                <label className={styles.fullField}>
                  Cargo Details
                  <input type="text" placeholder="Weight, dimensions, type" />
                </label>

                <button type="button" className="btn btn-accent">
                  <span>Initiate Request</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
