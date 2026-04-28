import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>LeadGuard | Stop Losing Leads After Hours</title>
        <meta
          name="description"
          content="LeadGuard helps contractors respond to every lead within 60 seconds using instant SMS follow-up and a simple lead pipeline."
        />
      </Head>

      <main className="page">
        <section className="hero">
          <div className="wrap">
            <h1>Stop Losing Jobs to Slow Follow-Up</h1>
            <p>
              LeadGuard instantly texts every new lead, qualifies them, and helps contractors book more jobs—even after
              hours.
            </p>
            <div className="ctaRow">
              <a className="cta" href="mailto:masonsoccer18@outlook.com?subject=LeadGuard%20Audit">
                Book a Free 10-Minute Audit
              </a>
              <p className="note">Fort Collins-based. Pilot slots available.</p>
            </div>
            <div className="stack">
              <span>Instant SMS response</span>
              <span>Lead tracking pipeline</span>
              <span>Weekly reporting</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>How LeadGuard Makes You Money</h2>
            <ul className="grid">
              <li>
                <strong>1) Capture</strong>
                <p>We hook into your web form and incoming lead channels.</p>
              </li>
              <li>
                <strong>2) Respond</strong>
                <p>Every lead gets a text response in under 60 seconds (24/7).</p>
              </li>
              <li>
                <strong>3) Book</strong>
                <p>Leads are qualified and scheduled quickly. You stop losing jobs.</p>
              </li>
            </ul>
          </div>
        </section>

        <section className="section pricing">
          <div className="wrap">
            <h2>Simple Pricing</h2>
            <div className="card">
              <h3>Lead Conversion Pilot</h3>
              <p>
                <strong>$1,500 setup</strong> + <strong>$1,500/month</strong>
              </p>
              <ul>
                <li>Instant SMS follow-up</li>
                <li>Pipeline + reporting</li>
                <li>Qualification prompts</li>
              </ul>
              <a className="cta" href="mailto:masonsoccer18@outlook.com?subject=LeadGuard%20Pilot">
                Apply for Pilot
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2>FAQ</h2>
            <div className="faq">
              <div>
                <strong>Do I need new software?</strong>
                <p>No. We install a system around what you already have.</p>
              </div>
              <div>
                <strong>Is it automated?</strong>
                <p>
                  Mostly. We automate follow-up, reporting, and lead handling so your crew can keep working.
                </p>
              </div>
              <div>
                <strong>Who is this for?</strong>
                <p>Contractors: garage doors, HVAC, plumbing, electrical, roofing.</p>
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="wrap">
            <p>
              Email: <a href="mailto:masonsoccer18@outlook.com">masonsoccer18@outlook.com</a>
            </p>
          </div>
        </footer>
      </main>

      <style jsx>{`
        .page {
          font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
          color: #0f172a;
          line-height: 1.5;
          margin: 0;
        }
        .wrap {
          max-width: 960px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }
        .hero {
          background: radial-gradient(1200px 600px at 20% 10%, #e0f2fe, #fff);
          padding: 4rem 0;
          border-bottom: 1px solid #e2e8f0;
        }
        h1 {
          font-size: clamp(2.6rem, 5vw, 3.5rem);
          margin: 0 0 1rem;
          font-weight: 800;
        }
        p {
          margin: 0;
          max-width: 60ch;
        }
        .ctaRow {
          margin-top: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.9rem 1.2rem;
          border-radius: 9999px;
          background: #2563eb;
          color: #fff;
          text-decoration: none;
          font-weight: 700;
          box-shadow: 0 10px 30px rgba(37, 99, 235, 0.25);
        }
        .cta:hover { opacity: 0.9; }
        .note { color: #475569; font-size: 0.95rem; }
        .stack {
          margin-top: 1rem;
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          color: #0f172a;
        }
        .stack span {
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          color: #1e40af;
          border-radius: 9999px;
          padding: 0.45rem 0.8rem;
          font-size: 0.95rem;
        }
        .section {
          padding: 3rem 0;
          border-bottom: 1px solid #e2e8f0;
        }
        .section h2 {
          margin: 0 0 1rem;
          font-size: 1.8rem;
          font-weight: 800;
        }
        .grid {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }
        .grid li {
          border: 1px solid #e2e8f0;
          border-radius: 1rem;
          padding: 1.2rem;
          background: #fff;
        }
        .grid strong { display: block; margin-bottom: 0.4rem; }
        .pricing .card {
          border: 1px solid #e2e8f0;
          border-radius: 1.2rem;
          padding: 1.4rem;
          background: #fff;
          max-width: 480px;
        }
        .pricing ul {
          list-style: none;
          padding: 0;
          margin: 0 0 1rem;
        }
        .pricing li { margin: 0.3rem 0; }
        .faq {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .faq div {
          border: 1px solid #e2e8f0;
          border-radius: 1rem;
          padding: 1rem;
          background: #fff;
        }
        .footer { padding: 2rem 0; background: #f8fafc; }
        @media (max-width: 900px) {
          .grid { grid-template-columns: 1fr; }
          .faq { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
}
