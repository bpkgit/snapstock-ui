import { Link } from "react-router-dom";
import ReceiptDemo from "../components/ReceiptDemo";
import "./Home.css";

const STEPS = [
  {
    n: "01",
    title: "Upload the order photo",
    body: "A handwritten list, a WhatsApp screenshot, a torn page from a notebook — whatever the order arrived as.",
  },
  {
    n: "02",
    title: "SnapStock reads and matches it",
    body: "Item names and quantities are extracted, cleaned up, and matched against a shared catalog of common products.",
  },
  {
    n: "03",
    title: "Get a priced estimate in minutes",
    body: "A clean itemized quotation comes back, with anything uncertain flagged separately for a quick manual check.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">For kirana &amp; FMCG distribution</span>
            <h1>
              Turn a photo of an order<br />into a priced estimate.
            </h1>
            <p className="hero-sub">
              Merchants spend two to three hours cross-checking handwritten
              orders against their price list. SnapStock reads the photo and
              hands back an estimate while the kettle's still boiling.
            </p>
            <div className="hero-actions">
              <Link to="/demo" className="btn-primary">Try the demo</Link>
              <Link to="/about" className="btn-secondary">How it works</Link>
            </div>
          </div>

          <div className="hero-visual">
            <ReceiptDemo />
          </div>
        </div>
      </section>

      <section className="steps">
        <div className="container">
          <h2 className="steps-heading">From photo to estimate, in three steps</h2>
          <div className="steps-grid">
            {STEPS.map((step) => (
              <div className="step" key={step.n}>
                <span className="step-n">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
