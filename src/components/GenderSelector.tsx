"use client";

import { motion } from "framer-motion";

interface GenderSelectorProps {
    gender: "male" | "female";
    onChange: (g: "male" | "female") => void;
    color: string;
}

export default function GenderSelector({ gender, onChange, color }: GenderSelectorProps) {
    return (
        <div className="gender-selector">
            <button
                className={`gender-btn ${gender === "male" ? "gender-active" : ""}`}
                onClick={() => onChange("male")}
            >
                {gender === "male" && (
                    <motion.div
                        className="gender-bg"
                        layoutId="genderActive"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        style={{ background: `${color}20`, borderColor: `${color}40` }}
                    />
                )}
                <span className="gender-emoji">👨</span>
                <span className="gender-label">Homme</span>
            </button>
            <button
                className={`gender-btn ${gender === "female" ? "gender-active" : ""}`}
                onClick={() => onChange("female")}
            >
                {gender === "female" && (
                    <motion.div
                        className="gender-bg"
                        layoutId="genderActive"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        style={{ background: `${color}20`, borderColor: `${color}40` }}
                    />
                )}
                <span className="gender-emoji">👩</span>
                <span className="gender-label">Femme</span>
            </button>

            <style jsx>{`
        .gender-selector {
          display: flex;
          gap: 12px;
        }

        .gender-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          background: var(--bg-card);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
          position: relative;
          flex: 1;
          justify-content: center;
        }

        .gender-btn:hover {
          border-color: ${color}50;
          color: var(--text-primary);
        }

        .gender-active {
          color: var(--text-primary);
        }

        .gender-bg {
          position: absolute;
          inset: 0;
          border-radius: var(--radius-md);
          border: 1px solid;
          z-index: -1;
        }

        .gender-emoji {
          font-size: 20px;
        }

        .gender-label {
          font-weight: 600;
        }
      `}</style>
        </div>
    );
}
