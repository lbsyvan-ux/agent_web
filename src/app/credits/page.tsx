"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Coins, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { creditPacks, creditTransactions, totalCredits, usedCredits } from "@/data/mockDashboard";
import CreditPackCard from "@/components/CreditPackCard";
import type { CreditPack } from "@/data/mockDashboard";

export default function CreditsPage() {
    const [purchased, setPurchased] = useState<string | null>(null);
    const remaining = totalCredits - usedCredits;

    const handlePurchase = (pack: CreditPack) => {
        setPurchased(pack.id);
        setTimeout(() => setPurchased(null), 3000);
    };

    return (
        <div className="page-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="page-title">Crédits</h1>
                <p className="page-subtitle">Gérez vos crédits et rechargez pour alimenter vos agents IA.</p>

                {/* Credit Overview */}
                <div className="credits-overview">
                    <div className="credit-stat-card glass-card">
                        <div className="credit-stat-icon" style={{ background: "rgba(139, 92, 246, 0.15)" }}>
                            <Coins size={22} color="#8b5cf6" />
                        </div>
                        <div>
                            <span className="credit-stat-label">Solde actuel</span>
                            <span className="credit-stat-value">{remaining.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="credit-stat-card glass-card">
                        <div className="credit-stat-icon" style={{ background: "rgba(16, 185, 129, 0.15)" }}>
                            <TrendingUp size={22} color="#10b981" />
                        </div>
                        <div>
                            <span className="credit-stat-label">Total acheté</span>
                            <span className="credit-stat-value">{totalCredits.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="credit-stat-card glass-card">
                        <div className="credit-stat-icon" style={{ background: "rgba(245, 158, 11, 0.15)" }}>
                            <TrendingDown size={22} color="#f59e0b" />
                        </div>
                        <div>
                            <span className="credit-stat-label">Utilisés</span>
                            <span className="credit-stat-value">{usedCredits.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Credit Packs */}
                <section className="credit-packs-section">
                    <h2 className="section-title">Recharger vos crédits</h2>
                    <div className="packs-grid">
                        {creditPacks.map((pack, i) => (
                            <CreditPackCard
                                key={pack.id}
                                pack={pack}
                                index={i}
                                onPurchase={handlePurchase}
                            />
                        ))}
                    </div>
                    {purchased && (
                        <motion.div
                            className="purchase-success"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                        >
                            ✅ Crédits ajoutés avec succès !
                        </motion.div>
                    )}
                </section>

                {/* Transaction History */}
                <section className="transactions-section">
                    <h2 className="section-title">Historique</h2>
                    <div className="transactions-list glass-card">
                        {creditTransactions.map((tx) => (
                            <div key={tx.id} className="transaction-row">
                                <div className="tx-icon-wrapper" style={{
                                    background: tx.type === "purchase" ? "rgba(16, 185, 129, 0.12)" : "rgba(245, 158, 11, 0.12)"
                                }}>
                                    {tx.type === "purchase" ? (
                                        <ArrowUpRight size={16} color="#10b981" />
                                    ) : (
                                        <ArrowDownRight size={16} color="#f59e0b" />
                                    )}
                                </div>
                                <div className="tx-info">
                                    <span className="tx-description">{tx.description}</span>
                                    <span className="tx-date">{new Date(tx.date).toLocaleDateString("fr-FR")}</span>
                                </div>
                                <span className={`tx-amount ${tx.type === "purchase" ? "tx-positive" : "tx-negative"}`}>
                                    {tx.type === "purchase" ? "+" : ""}{tx.amount.toLocaleString()}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </motion.div>

            <style jsx>{`
        .page-title {
          font-size: 28px;
          margin-bottom: 6px;
        }

        .page-subtitle {
          font-size: 15px;
          color: var(--text-secondary);
          margin-bottom: 32px;
        }

        .credits-overview {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 48px;
        }

        .credit-stat-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .credit-stat-card:hover {
          transform: none;
        }

        .credit-stat-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .credit-stat-label {
          display: block;
          font-size: 12px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
          margin-bottom: 2px;
        }

        .credit-stat-value {
          display: block;
          font-family: 'Outfit', sans-serif;
          font-size: 24px;
          font-weight: 700;
        }

        .section-title {
          font-size: 20px;
          margin-bottom: 20px;
        }

        .credit-packs-section {
          margin-bottom: 48px;
        }

        .packs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }

        .purchase-success {
          text-align: center;
          margin-top: 20px;
          padding: 12px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: var(--radius-md);
          color: #10b981;
          font-weight: 600;
          font-size: 14px;
        }

        .transactions-list {
          padding: 8px;
          overflow: hidden;
        }

        .transactions-list:hover {
          transform: none;
        }

        .transaction-row {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px;
          border-bottom: 1px solid var(--border-subtle);
          transition: background 0.2s;
        }

        .transaction-row:last-child {
          border-bottom: none;
        }

        .transaction-row:hover {
          background: rgba(139, 92, 246, 0.03);
        }

        .tx-icon-wrapper {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .tx-info {
          flex: 1;
        }

        .tx-description {
          display: block;
          font-size: 14px;
          font-weight: 500;
        }

        .tx-date {
          display: block;
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }

        .tx-amount {
          font-family: 'Outfit', sans-serif;
          font-size: 16px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .tx-positive {
          color: #10b981;
        }

        .tx-negative {
          color: #f59e0b;
        }
      `}</style>
        </div>
    );
}
