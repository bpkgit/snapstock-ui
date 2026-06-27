import { useRef, useState } from "react";
import { generateQuotation, type QuotationResult } from "../api";
import "./Demo.css";

export default function Demo() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<QuotationResult | null>(null);

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setResult(null);
    setError(null);
  }

  async function handleGenerate() {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await generateQuotation(file);
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not reach the SnapStock backend."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="demo">
      <div className="container demo-grid">
        <section className="pane">
          <div className="pane-header">
            <h2>Upload an order photo</h2>
            <span className="pane-label">Handwritten list or WhatsApp screenshot</span>
          </div>

          <div className="pane-body">
            <div
              className="dropzone"
              onClick={() => fileInputRef.current?.click()}
            >
              {previewUrl ? (
                <img src={previewUrl} alt="Selected order" className="preview-img" />
              ) : (
                <>
                  <span className="dropzone-icon" aria-hidden="true">+</span>
                  <span>Click to choose a photo</span>
                </>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              hidden
            />
          </div>

          <div className="pane-footer">
            <button onClick={handleGenerate} disabled={!file || loading}>
              {loading ? "Reading the photo…" : "Generate estimate"}
            </button>
          </div>
        </section>

        <section className="pane">
          <div className="pane-header">
            <h2>Estimate</h2>
            <span className="pane-label">
              {result ? result.stage : error ? "Error" : "Awaiting upload"}
            </span>
          </div>

          <div className="pane-body scrollable">
            {error && (
              <div className="error">
                {error}
                <div className="error-hint">
                  The backend isn't connected yet in this preview — this
                  panel will populate once it's wired up.
                </div>
              </div>
            )}

            {!error && !result && !loading && (
              <div className="empty-state">
                Upload a photo on the left and generate an estimate to see
                matched items, pricing, and anything that needs a manual
                check, here.
              </div>
            )}

            {result && (
              <>
                <div className="block">
                  <h3>Matched items</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Item</th><th>Qty</th><th>Unit price</th><th>Line total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.matched_items.map((item, i) => (
                        <tr key={i}>
                          <td>{item.name}</td>
                          <td>{item.quantity}</td>
                          <td>₹{item.unit_price.toFixed(2)}</td>
                          <td>₹{item.line_total.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {result.unmatched_items.length > 0 && (
                  <div className="block">
                    <h3>Needs a manual check</h3>
                    <ul className="unmatched-list">
                      {result.unmatched_items.map((item, i) => (
                        <li key={i}>
                          <span className="unmatched-text">{item.raw_text}</span>
                          <span className="unmatched-reason">{item.reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="block total-block">
                  <span>Total</span>
                  <span>₹{result.total.toFixed(2)}</span>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
