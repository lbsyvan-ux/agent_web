"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { deploymentSteps } from "@/data/mockDashboard";

interface DeploymentProgressProps {
    currentStep: number;
    agentName: string;
    color: string;
    simulate?: boolean;
}

export default function DeploymentProgress({
    currentStep: initialStep,
    agentName,
    color,
    simulate = false,
}: DeploymentProgressProps) {
    const [step, setStep] = useState(initialStep);

    useEffect(() => {
        if (!simulate) return;
        const interval = setInterval(() => {
            setStep((prev) => {
                if (prev >= deploymentSteps.length - 1) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + 1;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, [simulate]);

    const progress = ((step + 1) / deploymentSteps.length) * 100;
    const isComplete = step === deploymentSteps.length - 1;

    return (
        <div className="deployment-container">
            <div className="deployment-header">
                <h4>Déploiement de {agentName}</h4>
                <span className={`badge ${isComplete ? "badge-active" : "badge-deploying"}`}>
                    {isComplete ? "Opérationnel" : "En cours..."}
                </span>
            </div>

            <div className="progress-bar-container">
                <motion.div
                    className="progress-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{
                        background: isComplete
                            ? "linear-gradient(90deg, #10b981, #06b6d4)"
                            : `linear-gradient(90deg, ${color}, ${color}aa)`,
                    }}
                />
            </div>

            <div className="deployment-steps">
                {deploymentSteps.map((label, i) => {
                    const isDone = i <= step;
                    const isCurrent = i === step && !isComplete;
                    return (
                        <motion.div
                            key={i}
                            className={`deploy-step ${isDone ? "step-done" : ""} ${isCurrent ? "step-current" : ""}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div
                                className="step-indicator"
                                style={{
                                    background: isDone ? (isComplete ? "#10b981" : color) : "var(--bg-card)",
                                    borderColor: isDone ? "transparent" : "var(--border-subtle)",
                                }}
                            >
                                {isDone ? (
                                    <Check size={12} color="white" />
                                ) : isCurrent ? (
                                    <Loader2 size={12} className="spinning" />
                                ) : (
                                    <span className="step-number">{i + 1}</span>
                                )}
                            </div>
                            <span className="step-label">{label}</span>
                        </motion.div>
                    );
                })}
            </div>

            <style jsx>{`
        .deployment-container {
          padding: 24px;
          background: var(--bg-glass);
          border: 1px solid var(--border-card);
          border-radius: var(--radius-lg);
        }

        .deployment-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .deployment-header h4 {
          font-size: 15px;
          font-weight: 600;
        }

        .deployment-steps {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 20px;
        }

        .deploy-step {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .step-indicator {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 2px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: var(--transition);
        }

        .step-number {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
        }

        .step-label {
          font-size: 13px;
          color: var(--text-muted);
          transition: var(--transition);
        }

        .step-done .step-label {
          color: var(--text-primary);
        }

        .step-current .step-label {
          color: ${color};
          font-weight: 600;
        }

        :global(.spinning) {
          animation: spin 1s linear infinite;
          color: ${color};
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
