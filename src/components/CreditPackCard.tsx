"use client";

import { motion } from "framer-motion";
import { Sparkles, Check } from "lucide-react";
import type { CreditPack } from "@/data/mockDashboard";

interface CreditPackCardProps {
    pack: CreditPack;
    index: number;
    onPurchase: (pack: CreditPack) => void;
}

export default function CreditPackCard({ pack, index, onPurchase }: CreditPackCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`credit-pack ${pack.popular ? "credit-pack-popular" : ""}`}
        >
            {pack.popular && (
                <div className="popular-badge">
                    <Sparkles size={12} />
                    <span>Populaire</span>
                </div>
            )}

            <h3 className="pack-name">{pack.name}</h3>
            <div className="pack-credits">
                <span className="credits-number">{pack.credits.toLocaleString()}</span>
                <span className="credits-label">crédits</span>
            </div>
            <div className="pack-price">
                <span className="price-amount">{pack.price}€</span>
            </div>

            <ul className="pack-features">
                <li><Check size={14} /> Utilisable sur tous vos agents</li>
                <li><Check size={14} /> Crédits sans expiration</li>
                <li><Check size={14} /> Suivi en temps réel</li>
                {pack.popular && <li><Check size={14} /> Meilleur rapport qualité/prix</li>}
            </ul>

            <button className="btn-primary pack-btn" onClick={() => onPurchase(pack)}>
                Acheter
            </button>

            <style jsx>{`
        .credit-pack {
          padding: 32px 24px;
          background: var(--bg-glass);
          border: 1px solid var(--border-card);
          border-radius: var(--radius-lg);
          text-align: center;
          position: relative;
          transition: var(--transition);
        }

        .credit-pack:hover {
          border-color: rgba(139, 92, 246, 0.35);
          transform: translateY(-4px);
          box-shadow: var(--shadow-glow);
        }

        .credit-pack-popular {
          border-color: rgba(139, 92, 246, 0.4);
          background: linear-gradient(
            180deg,
            rgba(139, 92, 246, 0.08) 0%,
            var(--bg-glass) 40%
          );
        }

        .popular-badge {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 14px;
          background: var(--gradient-primary);
          border-radius: 100px;
          font-size: 12px;
          font-weight: 600;
          color: white;
          white-space: nowrap;
        }

        .pack-name {
          font-size: 18px;
          margin-bottom: 16px;
          color: var(--text-primary);
        }

        .pack-credits {
          margin-bottom: 8px;
        }

        .credits-number {
          font-family: 'Outfit', sans-serif;
          font-size: 36px;
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .credits-label {
          display: block;
          font-size: 13px;
          color: var(--text-muted);
          margin-top: -4px;
        }

        .pack-price {
          margin-bottom: 24px;
        }

        .price-amount {
          font-family: 'Outfit', sans-serif;
          font-size: 28px;
          font-weight: 700;
        }

        .pack-features {
          list-style: none;
          text-align: left;
          margin-bottom: 24px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .pack-features li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--text-secondary);
        }

        .pack-features li :global(svg) {
          color: var(--accent-green);
          flex-shrink: 0;
        }

        .pack-btn {
          width: 100%;
        }
      `}</style>
        </motion.div>
    );
}
