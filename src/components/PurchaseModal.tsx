"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, Shield, Loader2 } from "lucide-react";
import { useState } from "react";

interface PurchaseModalProps {
    isOpen: boolean;
    onClose: () => void;
    agentName: string;
    agentRole: string;
    price: number;
    color: string;
    onConfirm: () => void;
}

export default function PurchaseModal({
    isOpen,
    onClose,
    agentName,
    agentRole,
    price,
    color,
    onConfirm,
}: PurchaseModalProps) {
    const [loading, setLoading] = useState(false);

    const handleConfirm = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onConfirm();
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                    <motion.div
                        className="modal-container"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    >
                        <button className="modal-close" onClick={onClose}>
                            <X size={20} />
                        </button>

                        <div className="modal-icon" style={{ background: `${color}18`, borderColor: `${color}30` }}>
                            <CreditCard size={28} color={color} />
                        </div>

                        <h2 className="modal-title">Confirmer l&apos;achat</h2>
                        <p className="modal-subtitle">
                            Agent <strong>{agentName}</strong> — {agentRole}
                        </p>

                        <div className="modal-price-box">
                            <span className="modal-price">{price}€</span>
                            <span className="modal-price-period">/mois</span>
                        </div>

                        <div className="modal-details">
                            <div className="modal-detail-row">
                                <span>Agent IA dédié</span>
                                <span>✓</span>
                            </div>
                            <div className="modal-detail-row">
                                <span>Clé API automatique</span>
                                <span>✓</span>
                            </div>
                            <div className="modal-detail-row">
                                <span>Déploiement Docker</span>
                                <span>✓</span>
                            </div>
                            <div className="modal-detail-row">
                                <span>Support 24/7</span>
                                <span>✓</span>
                            </div>
                        </div>

                        <button
                            className="btn-primary modal-confirm-btn"
                            onClick={handleConfirm}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="spinning" />
                                    Traitement en cours...
                                </>
                            ) : (
                                <>
                                    <CreditCard size={18} />
                                    Payer avec Stripe
                                </>
                            )}
                        </button>

                        <div className="modal-secure">
                            <Shield size={14} />
                            <span>Paiement sécurisé par Stripe</span>
                        </div>
                    </motion.div>

                    <style jsx>{`
            .modal-overlay {
              position: fixed;
              inset: 0;
              background: rgba(0, 0, 0, 0.7);
              backdrop-filter: blur(8px);
              z-index: 1000;
            }

            .modal-container {
              position: fixed;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 90%;
              max-width: 440px;
              background: var(--bg-secondary);
              border: 1px solid var(--border-card);
              border-radius: var(--radius-xl);
              padding: 40px 32px;
              z-index: 1001;
              text-align: center;
            }

            .modal-close {
              position: absolute;
              top: 16px;
              right: 16px;
              width: 36px;
              height: 36px;
              display: flex;
              align-items: center;
              justify-content: center;
              background: var(--bg-card);
              border: 1px solid var(--border-subtle);
              border-radius: 50%;
              color: var(--text-muted);
              cursor: pointer;
              transition: var(--transition);
            }

            .modal-close:hover {
              color: var(--text-primary);
              border-color: var(--accent-purple);
            }

            .modal-icon {
              width: 64px;
              height: 64px;
              border-radius: var(--radius-lg);
              border: 1px solid;
              display: flex;
              align-items: center;
              justify-content: center;
              margin: 0 auto 20px;
            }

            .modal-title {
              font-size: 22px;
              margin-bottom: 6px;
            }

            .modal-subtitle {
              font-size: 14px;
              color: var(--text-secondary);
              margin-bottom: 24px;
            }

            .modal-price-box {
              display: flex;
              align-items: baseline;
              justify-content: center;
              gap: 4px;
              margin-bottom: 24px;
            }

            .modal-price {
              font-family: 'Outfit', sans-serif;
              font-size: 42px;
              font-weight: 800;
              background: var(--gradient-primary);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            }

            .modal-price-period {
              font-size: 16px;
              color: var(--text-muted);
            }

            .modal-details {
              background: var(--bg-card);
              border: 1px solid var(--border-subtle);
              border-radius: var(--radius-md);
              padding: 16px;
              margin-bottom: 24px;
            }

            .modal-detail-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              font-size: 13px;
              color: var(--text-secondary);
              border-bottom: 1px solid var(--border-subtle);
            }

            .modal-detail-row:last-child {
              border-bottom: none;
            }

            .modal-detail-row span:last-child {
              color: var(--accent-green);
            }

            .modal-confirm-btn {
              width: 100%;
              padding: 16px;
              font-size: 16px;
              margin-bottom: 16px;
            }

            .modal-confirm-btn:disabled {
              opacity: 0.7;
              cursor: not-allowed;
              transform: none;
            }

            .modal-secure {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 6px;
              font-size: 12px;
              color: var(--text-muted);
            }

            :global(.spinning) {
              animation: spin 1s linear infinite;
            }

            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}</style>
                </>
            )}
        </AnimatePresence>
    );
}
