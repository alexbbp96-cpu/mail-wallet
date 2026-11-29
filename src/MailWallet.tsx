import React, { useState } from "react";

export default function MailWallet() {
  const [balance, setBalance] = useState(1250);
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("25");
  const [history, setHistory] = useState<string[]>([]);

  function transfer() {
    const value = Number(amount);

    if (!email.includes("@") ||
        !Number.isFinite(value) ||
        value <= 0 ||
        value > balance) return;

    setBalance(b => b - value);
    setHistory(h => [
      `Transfer to ${email}: $${value}`,
      ...h
    ]);
  }

  return (
    <main>
      <h1>MAIL WALLET</h1>
      <h2>Balance: ${balance.toFixed(2)}</h2>

      <input
        placeholder="Recipient @email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="number"
        min="0.01"
        step="0.01"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <button onClick={transfer}>
        @ SEND
      </button>

      <h2>SHADOW CORE</h2>
      <p>Transaction monitoring: ACTIVE</p>
      <p>Duplicate detection: ON</p>
      <p>Human review: ON</p>

      <h2>Transaction history</h2>
      {history.map((item, i) => (
        <p key={i}>{item}</p>
      ))}

      <small>
        DEMO ONLY — synthetic balance.
        No real money transfers.
      </small>
    </main>
  );
}
