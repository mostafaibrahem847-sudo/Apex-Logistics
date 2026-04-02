import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Last-Mile Delivery | Apex Logistics',
  description:
    'Apex last-mile delivery coordinates route intelligence, live telemetry, and verified proof of delivery for the final stage of logistics.',
};

const capabilities = [
  {
    label: 'Same-Day Execution',
    copy: 'Dynamic courier assignment, urban routing, and priority sequencing for urgent delivery windows.',
  },
  {
    label: 'Live GPS Telemetry',
    copy: 'Continuous driver, vehicle, and parcel signals with ETA updates and exception alerts.',
  },
  {
    label: 'Cryptographic Proof',
    copy: 'Verified handoff records, customer confirmation, and immutable delivery event history.',
  },
];

const routePoints = [
  { left: '16%', top: '32%' },
  { left: '34%', top: '54%' },
  { left: '52%', top: '38%' },
  { left: '72%', top: '62%' },
  { left: '84%', top: '28%' },
];

export default function LastMileDeliveryPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroImage} aria-hidden="true" />
          <div className={styles.heroShade} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.heroContent}>
              <span className="section-label">Service Sector 04</span>
              <h1 className={styles.title}>
                Last-Mile
                <span>Delivery</span>
              </h1>
              <p className={styles.heroCopy}>
                The final stage of the logistics chain. Engineered for unparalleled velocity,
                precision tracking, and absolute accountability. Your cargo, delivered exactly
                when demanded.
              </p>

              <div className={styles.heroActions}>
                <a href="#initiate-request" className="btn btn-accent">
                  <span>Deploy Network</span>
                </a>
                <a href="#capabilities" className="btn btn-light">
                  <span>View Protocols</span>
                </a>
              </div>
            </div>

            <aside className={styles.deliveryStatus} aria-label="Live delivery status">
              <span>Active Fleet</span>
              <strong>327</strong>
              <small>Micro-hubs synchronized</small>
            </aside>
          </div>
        </section>

        <section id="capabilities" className={styles.capabilitiesSection}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.kicker}>Operational Capabilities</span>
              <h2>Precision-engineered solutions for the most critical phase of transport.</h2>
            </div>

            <div className={styles.capabilityGrid}>
              {capabilities.map((capability, index) => (
                <article
                  key={capability.label}
                  className={`${styles.capabilityCard} ${index === 1 ? styles.featuredCard : ''}`}
                >
                  <span className={styles.cardIcon}>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{capability.label}</h3>
                  <p>{capability.copy}</p>
                  <small>{index === 1 ? 'Access portal' : 'Deploy module'}</small>
                </article>
              ))}

              <aside className={styles.mapPanel} aria-label="Live delivery telemetry map">
                <div className={styles.mapHeader}>
                  <span>Telemetry Grid</span>
                  <small>Live</small>
                </div>
                <div className={styles.mapCanvas}>
                  <div className={styles.routeLine} />
                  {routePoints.map((point, index) => (
                    <span
                      key={`${point.left}-${point.top}`}
                      className={styles.routePoint}
                      style={{
                        left: point.left,
                        top: point.top,
                        animationDelay: `${index * 0.18}s`,
                      }}
                    />
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="initiate-request" className={styles.requestSection}>
          <div className={styles.container}>
            <div className={styles.requestGrid}>
              <div className={styles.requestIntro}>
                <span className={styles.kicker}>Initiate Request</span>
                <h2>Submit operation parameters for immediate last-mile routing allocation.</h2>
                <div className={styles.contactBlock}>
                  <span>1-800-APEX-LOG</span>
                  <span>operations@apexlogistics.com</span>
                </div>
              </div>

              <form className={styles.form}>
                <label>
                  Drop Facility
                  <input type="text" placeholder="Warehouse / hub" />
                </label>

                <label>
                  Destination Type
                  <select defaultValue="retail">
                    <option value="retail">Select Cargo Type</option>
                    <option value="retail">Retail Delivery</option>
                    <option value="medical">Medical Priority</option>
                    <option value="enterprise">Enterprise Route</option>
                  </select>
                </label>

                <label>
                  Delivery Window
                  <input type="text" placeholder="e.g. Same day, 14:00-18:00" />
                </label>

                <button type="button" className="btn btn-accent">
                  <span>Launch Quote</span>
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
