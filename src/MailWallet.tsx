import React, { useState } from "react";

export default function MailWallet() {
  const [balance, setBalance] = useState(1250);
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("25.00");
  const [history, setHistory] = useState<string[]>([
    "Demo wallet initialized · +$1,250.00"
  ]);
  const [toast, setToast] = useState("");

  function transfer() {
    const value = Number(amount);

    if (!email.includes("@") || !email.includes(".")) {
      setToast("Enter a valid recipient email.");
      return;
    }
    if (!Number.isFinite(value) || value <= 0 || value > balance) {
      setToast("Enter a valid amount within the demo balance.");
      return;
    }

    setBalance(b => Math.round((b - value) * 100) / 100);
    setHistory(h => [
      `Demo transfer to ${email} · -$${value.toFixed(2)}`,
      ...h
    ]);
    setToast("Demo transfer recorded. No real money moved.");
  }

  return (
    <main style={{ maxWidth: 560, margin: "auto", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 800, letterSpacing: "0.08em" }}>
        <span>◈ MAIL WALLET</span>
        <span style={{ fontSize: 12, border: "1px solid #347d5b", color: "#8ce0ad", padding: "5px 9px", borderRadius: 99 }}>
          SHADOW DEMO
        </span>
      </div>

      <section style={{ background: "rgba(18,29,48,.94)", border: "1px solid #29364c", borderRadius: 20, padding: 22, marginTop: 18 }}>
        <div style={{ fontSize: 12, letterSpacing: "0.12em", color: "#91a2ba" }}>MY BALANCE · SYNTHETIC</div>
        <div style={{ fontSize: 42, fontWeight: 750, margin: "7px 0 4px" }}>${balance.toLocaleString("en-US", { minimumFractionDigits: 2 })}</div>
        <div style={{ color: "#91a2ba" }}>alex@soft-it.example</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 20 }}>
          <button onClick={() => alert("Demo only: no external payment rails connected.")} style={{ background: "#24354d", color: "white", border: "1px solid #344962", borderRadius: 12, padding: 14, fontWeight: 700 }}>
            ↙ Receive
          </button>
          <button onClick={() => document.getElementById("recipient")?.focus()} style={{ background: "#24354d", color: "white", border: "1px solid #344962", borderRadius: 12, padding: 14, fontWeight: 700 }}>
            ↗ Send
          </button>
        </div>
      </section>

      <section style={{ background: "rgba(18,29,48,.94)", border: "1px solid #29364c", borderRadius: 20, padding: 22, marginTop: 18 }}>
        <h2 style={{ marginTop: 0 }}>@ Transfer</h2>
        <input
          id="recipient"
          type="email"
          placeholder="Recipient @email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={{ width: "100%", background: "#0b1424", color: "white", border: "1px solid #29364c", borderRadius: 10, padding: 13, margin: "7px 0" }}
        />
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          aria-label="Amount"
          style={{ width: "100%", background: "#0b1424", color: "white", border: "1px solid #29364c", borderRadius: 10, padding: 13, margin: "7px 0" }}
        />
        <button
          onClick={transfer}
          style={{ width: "100%", border: 0, borderRadius: 11, background: "#72b7ff", color: "#081322", fontWeight: 800, padding: 14, marginTop: 6 }}
        >
          SEND DEMO TRANSFER
        </button>
        <div style={{ minHeight: 20, color: "#8ce0ad", fontSize: 14, marginTop: 10 }}>{toast}</div>
        <p style={{ fontSize: 12, color: "#91a2ba", lineHeight: 1.5, marginTop: 16 }}>
          Transfers change only this browser demo's sample balance. No real funds move.
        </p>
      </section>

      <section style={{ background: "rgba(18,29,48,.94)", border: "1px solid #29364c", borderRadius: 20, padding: 22, marginTop: 18 }}>
        <h2 style={{ marginTop: 0 }}>SHADOW CORE</h2>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0", borderBottom: "1px solid #29364c" }}>
          <span>Transaction monitoring</span>
          <span style={{ fontSize: 12, border: "1px solid #347d5b", color: "#8ce0ad", padding: "5px 9px", borderRadius: 99 }}>ACTIVE · DEMO</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0", borderBottom: "1px solid #29364c" }}>
          <span>Duplicate detection</span>
          <span style={{ fontSize: 12, border: "1px solid #347d5b", color: "#8ce0ad", padding: "5px 9px", borderRadius: 99 }}>ON</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0" }}>
          <span>Human review flag</span>
          <span style={{ fontSize: 12, border: "1px solid #347d5b", color: "#8ce0ad", padding: "5px 9px", borderRadius: 99 }}>ON</span>
        </div>
      </section>

      <section style={{ background: "rgba(18,29,48,.94)", border: "1px solid #29364c", borderRadius: 20, padding: 22, marginTop: 18 }}>
        <h2 style={{ marginTop: 0 }}>Recent activity</h2>
        {history.map((item, i) => (
          <div key={i} style={{ color: "#d7e4f7", fontSize: 14, padding: "9px 0", borderBottom: i < history.length - 1 ? "1px solid #29364c" : "none" }}>
            {item}
          </div>
        ))}
      </section>

      <p style={{ fontSize: 12, color: "#91a2ba", lineHeight: 1.5, marginTop: 16 }}>
        Prototype only. Not a bank, payment service, or production wallet. Balances and transactions are simulated and reset on reload.
      </p>

      <p style={{ marginTop: 20 }}>
        <a href="/shadow-demo.html" style={{ color: "#72b7ff" }}>Open standalone SHADOW CORE HTML demo</a>
      </p>
    </main>
  );
}
