import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Warehousing | Apex Logistics',
  description:
    'Apex warehousing combines climate-secure storage, live inventory telemetry, and controlled fulfillment capacity for modern supply chains.',
};

const capabilityCards = [
  {
    label: 'Climate Control',
    copy: 'Precision-conditioned environments for pharmaceuticals, electronics, and sensitive inventory.',
  },
  {
    label: 'Real-Time Ops',
    copy: 'Live stock movement, dock scheduling, and warehouse command visibility across all nodes.',
  },
  {
    label: 'Total Security',
    copy: 'Hardened access control, monitored handling, and traceable item-level custody events.',
  },
  {
    label: 'Dynamic Scale',
    copy: 'Adaptive space modules that expand with peak seasons, launches, and regional demand shifts.',
  },
];

const allocationSignals = [
  { label: 'Cold chain', value: '18%' },
  { label: 'Fast pick', value: '31%' },
  { label: 'Overflow', value: '12%' },
  { label: 'Bonded', value: '39%' },
];

export default function WarehousingPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroImage} aria-hidden="true" />
          <div className={styles.heroShade} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroContent}>
                <span className="section-label">Logistics Infrastructure 02</span>
                <h1 className={styles.title}>
                  Ware
                  <span>Housing</span>
                </h1>
                <p className={styles.heroCopy}>
                  Kinetic storage architecture engineered for rapid deployment, high-density,
                  multi-modal facilities designed to sustain global supply chain integrity.
                </p>
              </div>

              <aside className={styles.heroStat}>
                <small>Allocation</small>
                <strong>84%</strong>
                <span>Live capacity synchronized</span>
              </aside>
            </div>

            <div className={styles.heroMeta}>
              <span>Cologne / Europe hub</span>
              <span>Real-time telemetry</span>
              <span>Multi-zone inventory grid</span>
            </div>
          </div>
        </section>

        <section className={styles.capabilitiesSection}>
          <div className={styles.container}>
            <div className={styles.capabilitiesGrid}>
              {capabilityCards.map((card, index) => (
                <article key={card.label} className={styles.capabilityCard}>
                  <span className={styles.cardIcon}>{String(index + 1).padStart(2, '0')}</span>
                  <h2>{card.label}</h2>
                  <p>{card.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.philosophySection}>
          <div className={styles.container}>
            <div className={styles.philosophyGrid}>
              <div className={styles.philosophyImage} aria-hidden="true" />
	              <div className={styles.philosophyPanel}>
	                <span className={styles.kicker}>Operational Philosophy</span>
	                <h2 className={styles.philosophyTitle}>
	                  <span className={styles.philosophyLine}>Your Goods.</span>
	                  <span className={`${styles.philosophyLine} ${styles.philosophyAccent}`}>
	                    Our
	                  </span>
	                  <span className={`${styles.philosophyLine} ${styles.philosophyAccent}`}>
	                    Responsibility.
	                  </span>
	                </h2>
	                <p>
	                  Storage is never passive at Apex. Every rack, aisle, dock, and retrieval zone
                  is calibrated for velocity, accuracy, and controlled access.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.allocationSection}>
          <div className={styles.container}>
            <div className={styles.allocationGrid}>
              <div className={styles.allocationIntro}>
                <span className={styles.kicker}>Secure Allocation</span>
                <h2>Secure allocation</h2>
                <p>
                  Adaptive warehouse provisioning. Our algorithms calculate optimized spatial
                  placement based on inventory velocity, handling class, and regional demand.
                </p>

                <div className={styles.signalList}>
                  {allocationSignals.map((signal) => (
                    <div key={signal.label} className={styles.signalItem}>
                      <span>{signal.label}</span>
                      <strong>{signal.value}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <form className={styles.form}>
                <label>
                  Commodity Matrix
                  <input type="text" placeholder="Legal name" />
                </label>

                <label>
                  Secure Contract
                  <input type="text" placeholder="Cargo classification" />
                </label>

                <label>
                  Capacity Req. (m²)
                  <input type="text" placeholder="e.g. 2500" />
                </label>

                <label>
                  Civil Duration
                  <input type="text" placeholder="e.g. 24" />
                </label>

                <div className={styles.checkboxRow}>
                  <label className={styles.checkItem}>
                    <input type="checkbox" />
                    <span>Climate</span>
                  </label>
                  <label className={styles.checkItem}>
                    <input type="checkbox" />
                    <span>Security</span>
                  </label>
                  <label className={styles.checkItem}>
                    <input type="checkbox" />
                    <span>Hazmat</span>
                  </label>
                </div>

                <button type="button" className="btn btn-accent">
                  <span>Initialize Allocation Protocol</span>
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
