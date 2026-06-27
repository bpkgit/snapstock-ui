import "./About.css";

export default function About() {
  return (
    <main>
      <section className="about">
        <div className="container about-inner">
          <span className="eyebrow">About</span>
          <h1>Why SnapStock exists</h1>

          <p className="about-lead">
            Preparing a price estimate from a handwritten or WhatsApp order
            photo takes most kirana distributors two to three hours — manually
            reading each line, looking up the price, and typing it all into a
            sheet. SnapStock collapses that into minutes.
          </p>

          <div className="about-block">
            <h2>How it works</h2>
            <p>
              An order photo is read by a vision-capable AI model, which
              extracts each item and quantity. Those items are matched
              against a shared catalog of common FMCG products. Anything
              matched gets priced automatically; anything uncertain is kept
              in a separate list for a quick manual check — nothing gets
              silently guessed.
            </p>
          </div>

          <div className="about-block">
            <h2>Who it's for</h2>
            <p>
              Distributors and wholesalers who take orders from many kirana
              retailers over WhatsApp, and shop owners who want a faster way
              to turn a customer's list into a priced estimate.
            </p>
          </div>

          <div className="about-block">
            <h2>What this is right now</h2>
            <p>
              A working demo of the core idea — upload, match, estimate.
              Merchant-specific catalogs, pricing, and accounts are on the
              roadmap, not part of this version yet.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
