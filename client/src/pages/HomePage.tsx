import { ArrowUpRight, Gem, Handshake, IndianRupee, Instagram, UsersRound } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { categoryCards } from '../data/site';
import { ButtonLink } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

const values = [
  {
    title: 'Quality',
    copy: 'Carefully selected materials and trusted craftsmanship.',
    Icon: Gem,
  },
  {
    title: 'Trust',
    copy: 'A relationship with customers that lasts beyond a purchase.',
    Icon: Handshake,
  },
  {
    title: 'Value',
    copy: 'Thoughtful fashion at accessible prices.',
    Icon: IndianRupee,
  },
  {
    title: 'Family',
    copy: 'Fashion for every generation.',
    Icon: UsersRound,
  },
];

const timeline = [
  ['1998', 'The First Store'],
  ['2008', 'Growing Into New Cities'],
  ['2018', 'A New Generation'],
  ['2026', 'Tradition Meets Modern Retail'],
];

const socialMoments = [
  {
    title: 'Morning silk stories',
    label: 'Customer Look',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Festive reds and golds',
    label: 'Campaign',
    image: 'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Everyday kurta ease',
    label: 'Reel',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85',
  },
  {
    title: 'Soft home textures',
    label: 'Home Edit',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85',
  },
];

export function HomePage() {
  const reduced = useReducedMotion();
  const rise = {
    initial: { opacity: 0, y: reduced ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, ease: 'easeOut' },
  };

  return (
    <>
      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=2200&q=90"
          alt="Model wearing a flowing red Indian ensemble"
        />
        <div className="hero-shade" />
        <Container className="hero-content">
          <motion.p {...rise} className="eyebrow light">
            SINCE 1919
          </motion.p>
          <motion.h1 {...rise} transition={{ delay: 0.08, duration: 0.7 }}>
            Style That
            <br />
            Carries Forward
          </motion.h1>
          <motion.p {...rise} transition={{ delay: 0.16, duration: 0.65 }} className="hero-copy">
            Contemporary fashion rooted in heritage, crafted for every generation.
          </motion.p>
          <motion.div {...rise} transition={{ delay: 0.24, duration: 0.65 }} className="hero-actions">
            <ButtonLink variant="light" href="#collections">Explore Collection</ButtonLink>
            <a className="text-link light" href="/stores">
              Find a Store <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </Container>
      </section>

      <div className="promo">
        <span>Festive Edit - Up to 60% Off</span>
        <a href="#collections">
          Shop now <ArrowUpRight size={15} />
        </a>
      </div>

      <section id="collections" className="section">
        <Container>
          <SectionHeading eyebrow="CURATED FOR LIFE" title="Explore Collections" action={{ label: 'View all', href: '/collections' }} />
          <div className="category-grid">
            {categoryCards.map((card) => (
              <article className="category-card" key={card.title}>
                <div className="image-wrap">
                  <img src={card.image} alt={`${card.title} collection`} loading="lazy" />
                </div>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <a className="text-link" href={`/${card.title.toLowerCase()}`}>
                    Shop {card.title} <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="heritage">
        <Container className="heritage-grid">
          <div>
            <p className="eyebrow">OUR STORY</p>
            <h2>
              A Legacy
              <br />
              of Style
            </h2>
            <p className="body-copy">
              VAStra began as a family-run textile and apparel store built on familiar faces, honest recommendations,
              and clothing chosen for real Indian homes. Today, that warmth meets a sharper retail experience across
              fashion, festivewear, kidswear, and home.
            </p>
            <ButtonLink href="/about">Our Story</ButtonLink>
          </div>
          <div className="timeline" aria-label="VAStra brand timeline">
            {timeline.map(([year, title]) => (
              <div key={year}>
                <b>{year}</b>
                <span>{title}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="feature">
            <div className="feature-image">
              <img
                src="https://images.unsplash.com/photo-1585488434465-256a72d0d20b?auto=format&fit=crop&w=1600&q=85"
                alt="Festive clothing with rich textiles"
                loading="lazy"
              />
            </div>
            <div className="feature-copy">
              <p className="eyebrow">THE FESTIVE EDIT</p>
              <h2>
                Tradition,
                <br />
                reimagined.
              </h2>
              <p>Pieces to make the gathering feel like yours.</p>
              <ButtonLink href="/collections/festive-edit">Discover the Edit</ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="values section">
        <Container>
          <SectionHeading eyebrow="THE VASTRA WAY" title="Why Choose Us" />
          <div className="values-grid">
            {values.map(({ title, copy, Icon }, index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section social-section">
        <Container>
          <SectionHeading eyebrow="SEEN AROUND THE BRAND" title="Fashion Moments" action={{ label: 'Follow along', href: '/journal' }} />
          <div className="social-grid">
            {socialMoments.map((moment) => (
              <article className="social-card" key={moment.title}>
                <img src={moment.image} alt={moment.title} loading="lazy" />
                <div>
                  <span><Instagram size={14} /> {moment.label}</span>
                  <h3>{moment.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="home-newsletter">
        <Container className="home-newsletter-inner">
          <div>
            <p className="eyebrow">NEWSLETTER</p>
            <h2>Stay In Style</h2>
            <p>Get new collection drops, seasonal edits and stories from the brand.</p>
          </div>
          <form className="newsletter-panel">
            <label className="sr-only" htmlFor="home-newsletter-email">Email address</label>
            <input id="home-newsletter-email" type="email" placeholder="Email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </Container>
      </section>
    </>
  );
}
