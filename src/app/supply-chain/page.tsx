import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { NETWORK_VIDEO_URL } from '@/lib/video-sources';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Supply Chain | Apex Logistics',
  description:
    'Apex supply chain orchestration connects procurement, manufacturing, warehousing, distribution, and delivery into one high-velocity operation.',
};

const flowSteps = [
  {
    label: 'Procurement',
    copy: 'Strategic sourcing and supplier coordination across global networks.',
  },
  {
    label: 'Manufacturing',
    copy: 'Production-ready planning with real-time demand visibility.',
  },
  {
    label: 'Distribution',
    copy: 'Responsive routing through regional hubs and fulfillment nodes.',
  },
  {
    label: 'Delivery',
    copy: 'Last-mile execution with precise ETA control and proof of handoff.',
  },
  {
    label: 'Analytics',
    copy: 'Decision frameworks that turn movement data into operational gains.',
  },
];

const advantages = [
  'Real-time visibility across sourcing, inventory, and movement.',
  'Predictive modeling that flags constraints before they hit schedules.',
  'Elastic capacity for seasonal spikes, new markets, and urgent lanes.',
  'Multi-stage security with encrypted shipment and partner data flows.',
];

const chartBars = [48, 61, 42, 79, 58, 92, 73];

export default function SupplyChainPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <video
            className={styles.heroVideo}
            src={NETWORK_VIDEO_URL}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            data-apex-await-loader="true"
            aria-hidden="true"
          />
          <div className={styles.heroShade} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div className={styles.heroContent}>
                <span className="section-label">Service Sector 03</span>
                <h1 className={styles.title}>
                  Supply
                  <span>Chain</span>
                </h1>
                <p className={styles.heroCopy}>
                  End-to-end visibility. Kinetic precision. We synchronize procurement,
                  manufacturing, and distribution into a single high-velocity operation.
                </p>
                <div className={styles.heroActions}>
                  <a href="#initialize-protocol" className="btn btn-accent">
                    <span>Initialize Protocol</span>
                  </a>
                  <a href="#operational-flow" className="btn btn-light">
                    <span>View Flow</span>
                  </a>
                </div>
              </div>

              <aside className={styles.statusCard} aria-label="Supply chain status">
                <span>System Status</span>
                <strong>Optimal</strong>
                <div className={styles.statusRow}>
                  <small>Live network</small>
                  <small>98.7%</small>
                </div>
                <div className={styles.statusTrack}>
                  <span />
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="operational-flow" className={styles.flowSection}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.kicker}>Operational Flow</span>
              <h2>The architecture of movement, synchronized from source to customer.</h2>
            </div>

            <div className={styles.flowGrid}>
              {flowSteps.map((step, index) => (
                <article key={step.label} className={styles.flowCard}>
                  <span className={styles.stepIcon}>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{step.label}</h3>
                  <p>{step.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.whySection}>
          <div className={styles.container}>
            <div className={styles.whyGrid}>
              <div>
                <div className={styles.sectionHead}>
                  <span className={styles.kicker}>Why Apex Supply Chain?</span>
                  <h2>Control every link without slowing the chain down.</h2>
                </div>

                <div className={styles.advantageList}>
                  {advantages.map((item) => (
                    <div key={item} className={styles.advantageItem}>
                      <span />
                      <p>{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <aside className={styles.analyticsCard}>
                <div className={styles.analyticsTop}>
                  <span>AI Network Sync</span>
                  <small>Live</small>
                </div>
                <div className={styles.metricGrid}>
                  <div>
                    <small>Active routes</small>
                    <strong>12,408</strong>
                  </div>
                  <div>
                    <small>Sync accuracy</small>
                    <strong>99.8%</strong>
                  </div>
                </div>
                <div className={styles.chart} aria-hidden="true">
                  {chartBars.map((height, index) => (
                    <span key={index} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="initialize-protocol" className={styles.protocolSection}>
          <div className={styles.container}>
            <div className={styles.protocolCard}>
              <span className={styles.kicker}>Initialize Protocol</span>
              <h2>Request a comprehensive supply chain audit and operations quote.</h2>

              <form className={styles.form}>
                <label>
                  Operation Type
                  <select defaultValue="optimized">
                    <option value="optimized">Optimized Volume</option>
                    <option value="global">Global Network Mapping</option>
                    <option value="warehouse">Warehouse + Distribution</option>
                    <option value="urgent">Urgent Recovery Plan</option>
                  </select>
                </label>

                <label>
                  Global Region / Lane
                  <input type="text" placeholder="e.g. MENA to Europe" />
                </label>

                <label className={styles.fullField}>
                  Operational Notes
                  <textarea placeholder="Tell us about your supply chain goals, constraints, and timelines." />
                </label>

                <button type="button" className="btn btn-accent">
                  <span>Transmit Request</span>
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
