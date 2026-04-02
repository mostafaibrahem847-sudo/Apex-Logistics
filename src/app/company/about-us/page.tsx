import type { Metadata } from 'next';
import Image from 'next/image';
import AnimatedWordStack from '@/components/AnimatedWordStack';
import AnimatedCharacterHeading from '@/components/AnimatedCharacterHeading';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import TransitionLink from '@/components/TransitionLink';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About Us | Apex Logistics',
  description:
    'Learn how Apex Logistics combines command-grade precision, infrastructure discipline, and global execution to move critical cargo without compromise.',
};

const pillars = [
  {
    number: '01',
    title: 'Precision',
    copy: 'Calculated execution from first-mile intake, lane mapping, and dock scheduling to final handoff.',
  },
  {
    number: '02',
    title: 'Reliability',
    copy: 'Systems engineered for continuity, uptime, and operational trust across every market we serve.',
  },
  {
    number: '03',
    title: 'Scale',
    copy: 'Global infrastructure capable of absorbing demand shifts without degrading delivery standards.',
  },
  {
    number: '04',
    title: 'Integrity',
    copy: 'Measured controls, verified custody, and transparent reporting across every protocol layer.',
  },
];

const stats = [
  { value: '15+', label: 'Years in operation' },
  { value: '120', label: 'Countries covered' },
  { value: '99.4%', label: 'On-time rate' },
  { value: '3.2M', label: 'Shipments coordinated' },
];

const leaders = [
  {
    name: 'Marcus Vance',
    title: 'Chief Execution Officer',
    src: '/images/Characters/ChatGPT Image Apr 24, 2026, 11_46_59 AM.webp',
    position: '52% 20%',
  },
  {
    name: 'Mustafa Muhamed',
    title: 'Head of Global Logistics',
    src: '/images/Characters/ChatGPT Image Apr 24, 2026, 11_47_09 AM.webp',
    position: '50% 18%',
  },
  {
    name: 'James Chen',
    title: 'VP of Terminal Operations',
    src: '/images/Characters/ChatGPT Image Apr 24, 2026, 11_49_48 AM.webp',
    position: '50% 16%',
  },
];

const milestones = [
  {
    year: '2008',
    title: 'Inception',
    copy: 'Founded to handle specialized high-risk freight in volatile regional corridors.',
  },
  {
    year: '2014',
    title: 'Global Node Expansion',
    copy: 'Established permanent terminal infrastructure across major continental logistics hubs.',
  },
  {
    year: '2020',
    title: 'ISO Certification',
    copy: 'Formalized control systems around custody, compliance, and fulfillment resilience.',
  },
  {
    year: '2024',
    title: 'Network Intelligence',
    copy: 'Deployed predictive routing layers and command analytics to optimize live shipment flow.',
  },
];

export default function AboutUsPage() {
  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <section className={styles.hero}>
          <Image
            src="/images/warehouse.webp"
            alt="Apex warehouse interior"
            fill
            priority
            className={styles.heroImage}
            sizes="100vw"
          />
          <div className={styles.heroShade} aria-hidden="true" />
          <div className={styles.heroGrid} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.heroInner}>
              <div className={styles.heroContent}>
                <span className="section-label">Company / About</span>
                <AnimatedCharacterHeading
                  as="h1"
                  className={styles.heroTitle}
                  lines={[
                    { text: 'Apex' },
                    { text: 'Logistics', className: styles.heroOutlineLine },
                  ]}
                />
                <p className={styles.heroCopy}>
                  Operational excellence at global scale. We engineer supply-chain systems
                  with military precision, securing trusted movement across high-stakes
                  environments.
                </p>
              </div>

              <div className={styles.heroTags}>
                <span>Founded 2008</span>
                <span>Global Network</span>
                <span>ISO Certified</span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.missionSection}>
          <div className={styles.sectionMarker} aria-hidden="true">
            N
          </div>
          <div className={styles.container}>
            <div className={styles.missionGrid}>
              <div className={styles.missionQuote}>
                <span className={styles.microLabel}>001 / Mission Protocol</span>
                <AnimatedWordStack
                  className={styles.missionTitle}
                  lines={[
                    { text: 'Moving The' },
                    { text: 'World.', className: styles.missionAccentLine },
                    { text: 'One Delivery' },
                    { text: 'At A Time.', className: styles.missionAccentLine },
                  ]}
                />
              </div>

              <div className={styles.missionBody}>
                <p>
                  At APEX, we do not just move freight. We secure the full logistics chain of
                  global commerce, founded on the principles of tactical discipline, speed of
                  response, and infrastructure resilience.
                </p>
                <p>
                  Our architecture is built on redundancy, precision, and visibility. When
                  standard channels fail, our calibrated supply systems preserve operational
                  flow under pressure.
                </p>
                <p>
                  Scale without control is noise. We provide both, unifying network strategy,
                  routing intelligence, and live execution layers into one measured command
                  surface.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.pillarsSection}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.microLabel}>002 / Core Principles</span>
            </div>
            <div className={styles.pillarsGrid}>
              {pillars.map((pillar) => (
                <article key={pillar.title} className={styles.pillarCard}>
                  <span className={styles.pillarNumber}>{pillar.number}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.statsSection}>
          <div className={styles.statsGrid} aria-hidden="true" />
          <div className={styles.container}>
            <div className={styles.statsBand}>
              {stats.map((stat) => (
                <article key={stat.label} className={styles.statCard}>
                  <span className={styles.microLabel}>003 / Metric</span>
                  <strong>{stat.value}</strong>
                  <small>{stat.label}</small>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.commandSection}>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.microLabel}>004 / Command Structure</span>
            </div>

            <div className={styles.commandGrid}>
              {leaders.map((leader) => (
                <article key={leader.name} className={styles.commandCard}>
                  <div className={styles.commandPortraitWrap}>
                    <Image
                      src={leader.src}
                      alt={leader.name}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                      className={styles.commandPortrait}
                      style={{ objectPosition: leader.position }}
                    />
                  </div>
                  <div className={styles.commandMeta}>
                    <h3>{leader.name}</h3>
                    <span>{leader.title}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.timelineSection}>
          <div className={styles.sectionMarker} aria-hidden="true">
            N
          </div>
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.microLabel}>005 / Operational History</span>
            </div>

            <div className={styles.timeline}>
              {milestones.map((milestone) => (
                <article key={milestone.year} className={styles.timelineItem}>
                  <span className={styles.timelineYear}>{milestone.year}</span>
                  <div className={styles.timelineBody}>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <Image
            src="/images/port.webp"
            alt=""
            fill
            className={styles.ctaImage}
            sizes="100vw"
          />
          <div className={styles.ctaShade} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.ctaPanel}>
              <span className={styles.microLabel}>006 / Strategic Alignment</span>
              <h2>Ready To Move With Apex?</h2>
              <div className={styles.ctaActions}>
                <TransitionLink href="/#services" className="btn btn-light">
                  <span>Explore Services</span>
                </TransitionLink>
                <TransitionLink href="/#contact" className="btn btn-accent">
                  <span>Contact Us</span>
                </TransitionLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
