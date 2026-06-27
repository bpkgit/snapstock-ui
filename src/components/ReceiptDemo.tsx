import { useEffect, useState } from "react";
import "./ReceiptDemo.css";

interface ReceiptLine {
  name: string;
  qty: string;
  price: string;
}

const SAMPLE_LINES: ReceiptLine[] = [
  { name: "Surf Excel 1kg", qty: "x2", price: "₹136.00" },
  { name: "Tata Salt 1kg", qty: "x5", price: "₹110.00" },
  { name: "Maggi Noodles", qty: "x12", price: "₹168.00" },
  { name: "Parle-G 800g", qty: "x3", price: "₹165.00" },
  { name: "Amul Toned Milk 1L", qty: "x8", price: "₹472.00" },
];

/**
 * The signature element — a receipt that "prints" itself line by line with
 * a running total, mirroring the literal product behaviour (a messy order
 * photo becomes a clean, itemized estimate). Loops on a timer for the
 * marketing hero; respects prefers-reduced-motion via the global stylesheet.
 */
export default function ReceiptDemo() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleCount((prev) => (prev >= SAMPLE_LINES.length ? 0 : prev + 1));
    }, 700);
    return () => clearInterval(interval);
  }, []);

  const total = SAMPLE_LINES.slice(0, visibleCount).reduce(
    (sum, line) => sum + parseFloat(line.price.replace(/[₹,]/g, "")),
    0
  );

  return (
    <div className="receipt">
      <div className="receipt-head">
        <span className="receipt-label">ESTIMATE</span>
        <span className="receipt-meta">SnapStock · Auto-generated</span>
      </div>

      <div className="receipt-rule" />

      <div className="receipt-lines">
        {SAMPLE_LINES.slice(0, visibleCount).map((line, i) => (
          <div className="receipt-line" key={i}>
            <span className="receipt-item">{line.name} <span className="receipt-qty">{line.qty}</span></span>
            <span className="receipt-price">{line.price}</span>
          </div>
        ))}
      </div>

      <div className="receipt-rule" />

      <div className="receipt-total">
        <span>TOTAL</span>
        <span>₹{total.toFixed(2)}</span>
      </div>

      <div className="receipt-tear" aria-hidden="true" />
    </div>
  );
}
