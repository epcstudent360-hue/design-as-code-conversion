import { Header, Footer, StickyBar } from '../components/Layout.jsx';
import { PayLink } from '../components/Pay.jsx';
import { BookingForm } from '../components/BookingForm.jsx';
import { Video } from '../components/Video.jsx';
import { DEEPAK_PHOTO } from '../config.js';
import { featuredCases, moreCases, pains, agenda, steps, doBook, dontBook, faqs } from '../content.js';

const Shield = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3l7 3v6c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9V6l7-3z" stroke="#FF8A3D" strokeWidth="2" strokeLinejoin="round" />
    <path d="M8.5 12l2.5 2.5 4.5-5" stroke="#FF8A3D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const UnlockButton = () => (
  <div className="cta-block">
    <PayLink className="btn btn-r btn-unlock">Unlock My Property Sales <span className="nowrap">Strategy • ₹49</span></PayLink>
    <p className="small">For developers and landowners only</p>
  </div>
);

function Plots({ sold, total }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className="plots" role="img" aria-label={`${sold} of ${total} plots sold`}>
        {Array.from({ length: total }, (_, i) => <i key={i} className={i < sold ? 's' : undefined} />)}
      </div>
      <p className="legend">
        <span><i className="s" aria-hidden="true" />Sold</span>
        <span><i className="a" aria-hidden="true" />Available</span>
      </p>
    </div>
  );
}

function Case({ c, small }) {
  return (
    <article className="case">
      <div className="case-top"><span>{c.label}</span>{c.tag && <span className="tag">{c.tag}</span>}</div>
      <div className="case-head">
        <p className={small ? 'big sm' : 'big'}>{c.big}</p>
        <h3>{c.title}</h3>
      </div>
      <figure>
        <figcaption>RESULTS IN META ADS</figcaption>
        <div className="shot">
          <picture>
            <source media="(max-width: 600px)" srcSet={`assets/img/${c.img}-m.webp`} width={c.sizeM[0]} height={c.sizeM[1]} />
            <img src={`assets/img/${c.img}.webp`} width={c.size[0]} height={c.size[1]} alt={c.alt}
              style={{ maxWidth: c.size[0] }} loading="lazy" decoding="async" />
          </picture>
        </div>
      </figure>
      <div className="case-body">
        <p>{c.text}</p>
        <div className="facts-col">
          <div className="facts">
            {c.facts.map(([v, l]) => <div className="fact" key={l}><b>{v}</b><span>{l}</span></div>)}
          </div>
          {c.plots && <Plots {...c.plots} />}
          {c.chips && <div className="chips">{c.chips.map((t) => <span key={t}>{t}</span>)}</div>}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="page">
      <Header cta="pay" />

      <main id="top">
        <section className="hero">
          <div className="hero-in">
            <p className="kicker">FROM ₹16 CR BUILDINGS TO 13 PLOTS IN ONE LAYOUT</p>
            <h1>We help developers get Meta Ads leads that convert into <em className="o">site visits and sales.</em></h1>
            <p className="sub">Get your 90-day sell-out strategy.</p>
            <p className="pill"><Shield />Not happy? Your ₹49 comes back.</p>
            <Video />
            <PayLink className="btn btn-o btn-hero">Book Your Strategy Call • ₹49</PayLink>
            <p className="fine">1-on-1 with Deepak · Developers &amp; landowners only · Not for channel partners</p>
          </div>
        </section>

        <div className="stats">
          <div className="stats-in">
            <p><b>₹16 Cr</b> commercial building sold</p>
            <p><b>13 of 39</b> plots sold</p>
            <p><b>₹3.5 Cr</b> villa sold</p>
          </div>
        </div>

        <section className="results" aria-labelledby="results-h">
          <div className="wrap">
            <div className="split">
              <p className="eyebrow">01 — THE RESULTS</p>
              <div className="main">
                <h2 className="h2" id="results-h">Results we've delivered <em className="r">for developers.</em></h2>
                <p className="lead">Real projects in and around Bengaluru, marketed by us on Meta Ads.</p>
              </div>
            </div>
            {featuredCases.map((c) => <Case c={c} key={c.title} />)}
            <h3 className="more-h">More developer projects</h3>
            {moreCases.map((c) => <Case c={c} key={c.title} small />)}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p className="disclaim">Results vary by project. Past results do not guarantee future sales.</p>
              <UnlockButton />
            </div>
          </div>
        </section>

        <section className="sec problem" aria-labelledby="problem-h">
          <p className="eyebrow">02 — THE PROBLEM</p>
          <h2 id="problem-h">Great projects don’t sell themselves. <em className="r">The right marketing does.</em></h2>
          <div className="pains">
            {pains.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
          <p className="fix">We fix this as your digital marketing partner, with Meta Ads that bring serious buyers to your sales team.</p>
        </section>

        <section className="sec split oncall" aria-labelledby="oncall-h">
          <p className="eyebrow">03 — ON THE CALL</p>
          <div className="main">
            <h2 className="h2" id="oncall-h">What we uncover <em className="r">in your ₹49 call.</em></h2>
            <div className="agenda">
              {agenda.map(([n, t, d]) => (
                <div key={n}><span className="n">{n}</span><div className="t"><h3>{t}</h3><p>{d}</p></div></div>
              ))}
            </div>
            <div style={{ paddingTop: 8 }}><UnlockButton /></div>
          </div>
        </section>

        <section className="sec split how" aria-label="How it works">
          <p className="eyebrow">04 — HOW IT WORKS</p>
          <div className="main steps">
            {steps.map(([n, t, d]) => <div key={n}><span className="n">{n}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </section>

        <section className="dark" aria-labelledby="fit-h">
          <div className="wrap split">
            <p className="eyebrow o">05 — BEFORE YOU BOOK</p>
            <div className="main">
              <h2 className="h2" id="fit-h">This call is for developers. <em className="o">Not for channel partners.</em></h2>
              <div className="fit">
                <div><p className="lbl">BOOK IF</p><ul>{doBook.map((t) => <li key={t}>{t}</li>)}</ul></div>
                <div className="no"><p className="lbl g">DON'T BOOK IF</p><ul>{dontBook.map((t) => <li key={t}>{t}</li>)}</ul></div>
              </div>
              <p className="closing">Premium properties need more than cheap leads. Quality creatives, the right buyers and consistent follow-up take a realistic marketing investment and time to build buyer trust.</p>
            </div>
          </div>
        </section>

        <section className="sec about" aria-labelledby="about-h">
          <div className="photo">
            {DEEPAK_PHOTO
              ? <img src={`assets/img/${DEEPAK_PHOTO}`} alt="Deepak" width="720" height="720" loading="lazy" />
              : 'Your photo'}
          </div>
          <div className="about-t">
            <p className="eyebrow">06 — WHO YOU'LL SPEAK WITH</p>
            <h2 id="about-h">Deepak</h2>
            <p className="role">Founder, RevenueOne HQ · Lead Generation Specialist for Property Developers</p>
            <p className="quote">"Let's discuss how to bring you qualified leads that turn into more site visits, and get your property sold within 90 days."</p>
            <p className="bio">I work with developers and landowners as their digital marketing partner, not as a broker. You speak with me, not a junior or a sales rep.</p>
          </div>
        </section>

        <section className="faq-sec" aria-labelledby="faq-h">
          <div className="wrap split">
            <p className="eyebrow">07 — QUESTIONS</p>
            <div className="main">
              <h2 className="h2" id="faq-h">Questions developers ask</h2>
              <div className="faq">
                {faqs.map(([q, a], i) => (
                  <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="final" id="cta" aria-labelledby="cta-h">
          <div className="final-in">
            <p className="kicker">PRIVATE PROPERTY SALES STRATEGY CALL</p>
            <h2 id="cta-h">Your project. Our marketing. <em className="o">Buyers at your site.</em></h2>
            <p className="sub">Buyer targeting, creative strategy and enquiry follow-up, planned for your project in one call.</p>
            <BookingForm />
            <p className="fine">Secure payment through Razorpay: UPI, cards or net banking. Our team will contact you within 24 hours to confirm your call. Developers and landowners only. Channel partners, please don't book.</p>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBar />
    </div>
  );
}
