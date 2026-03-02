"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowLeft, Check, ShoppingCart } from "lucide-react";
import { agents } from "@/data/agents";
import GenderSelector from "@/components/GenderSelector";
import PurchaseModal from "@/components/PurchaseModal";

const Model3DViewer = dynamic(() => import("@/components/Model3DViewer"), {
    ssr: false,
    loading: () => (
        <div style={{
            width: "100%",
            height: 450,
            background: "var(--bg-secondary)",
            borderRadius: "var(--radius-lg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid var(--border-card)",
            color: "var(--text-muted)",
            fontSize: 14,
        }}>
            Chargement du modèle 3D...
        </div>
    ),
});

export default function AgentDetailPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;
    const agent = agents.find((a) => a.slug === slug);

    const [gender, setGender] = useState<"male" | "female">("male");
    const [showPurchase, setShowPurchase] = useState(false);

    if (!agent) {
        return (
            <div className="page-container">
                <p>Agent non trouvé.</p>
            </div>
        );
    }

    return (
        <div className="page-container">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Back button */}
                <button className="back-btn" onClick={() => router.push("/")}>
                    <ArrowLeft size={18} />
                    <span>Retour au catalogue</span>
                </button>

                <div className="agent-detail-layout">
                    {/* Left: 3D + Gender */}
                    <div className="agent-3d-section">
                        <GenderSelector gender={gender} onChange={setGender} color={agent.color} />
                        <div style={{ marginTop: 16 }}>
                            <Model3DViewer gender={gender} color={agent.color} />
                        </div>
                        <p className="drag-hint">🖱️ Glissez pour faire tourner le modèle</p>
                    </div>

                    {/* Right: Info */}
                    <div className="agent-info-section">
                        <div className="agent-detail-header">
                            <div className="detail-icon" style={{ background: `${agent.color}18`, borderColor: `${agent.color}30` }}>
                                <span>{agent.icon}</span>
                            </div>
                            <div>
                                <h1 className="agent-detail-name">{agent.name}</h1>
                                <p className="agent-detail-role" style={{ color: agent.color }}>{agent.role}</p>
                            </div>
                        </div>

                        <p className="agent-detail-description">{agent.longDescription}</p>

                        <div className="agent-features-list">
                            <h3>Fonctionnalités</h3>
                            {agent.features.map((f, i) => (
                                <motion.div
                                    key={i}
                                    className="feature-item"
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                >
                                    <div className="feature-check" style={{ background: `${agent.color}20`, color: agent.color }}>
                                        <Check size={14} />
                                    </div>
                                    <div>
                                        <strong>{f.title}</strong>
                                        <p>{f.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="agent-purchase-box">
                            <div className="purchase-price">
                                <span className="purchase-amount">{agent.price}€</span>
                                <span className="purchase-period">/mois</span>
                            </div>
                            <button className="btn-primary purchase-btn" onClick={() => setShowPurchase(true)}>
                                <ShoppingCart size={18} />
                                Acheter cet agent
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>

            <PurchaseModal
                isOpen={showPurchase}
                onClose={() => setShowPurchase(false)}
                agentName={agent.name}
                agentRole={agent.role}
                price={agent.price}
                color={agent.color}
                onConfirm={() => {
                    setShowPurchase(false);
                    router.push("/dashboard");
                }}
            />

            <style jsx>{`
        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
          background: none;
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
          margin-bottom: 24px;
          border: none;
        }

        .back-btn:hover {
          color: var(--text-primary);
        }

        .agent-detail-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
        }

        .agent-3d-section {
          position: sticky;
          top: 40px;
        }

        .drag-hint {
          text-align: center;
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 12px;
        }

        .agent-detail-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .detail-icon {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-lg);
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          flex-shrink: 0;
        }

        .agent-detail-name {
          font-size: 32px;
          line-height: 1.2;
        }

        .agent-detail-role {
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .agent-detail-description {
          font-size: 15px;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 32px;
        }

        .agent-features-list h3 {
          font-size: 18px;
          margin-bottom: 16px;
        }

        .feature-item {
          display: flex;
          gap: 14px;
          padding: 14px 0;
          border-bottom: 1px solid var(--border-subtle);
        }

        .feature-item:last-child {
          border-bottom: none;
        }

        .feature-check {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .feature-item strong {
          display: block;
          font-size: 14px;
          margin-bottom: 2px;
        }

        .feature-item p {
          font-size: 13px;
          color: var(--text-muted);
          margin: 0;
        }

        .agent-purchase-box {
          margin-top: 32px;
          padding: 24px;
          background: var(--bg-glass);
          border: 1px solid var(--border-card);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .purchase-price {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .purchase-amount {
          font-family: 'Outfit', sans-serif;
          font-size: 36px;
          font-weight: 800;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .purchase-period {
          font-size: 16px;
          color: var(--text-muted);
        }

        .purchase-btn {
          padding: 14px 32px;
          font-size: 15px;
        }

        @media (max-width: 900px) {
          .agent-detail-layout {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .agent-3d-section {
            position: static;
          }
        }
      `}</style>
        </div>
    );
}
