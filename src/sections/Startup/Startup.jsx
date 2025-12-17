import React, { useState } from "react";
import "./startup.css";

/**
 * Startup / Landing screen
 * - Full viewport height
 * - Shows intro text (can use i18n via t)
 * - Click / button to enter the main site
 */
export default function Startup({ t, onEnter }) {
    const [leaving, setLeaving] = useState(false);

    const handleEnter = () => {
        if (leaving) return;
        setLeaving(true);
        // Wait for fade-out animation (see Startup.css: 360ms)
        window.setTimeout(() => {
            onEnter();
        }, 360);
    };

    return (
        <section className={`startup ${leaving ? "startup--leaving" : ""}`.trim()}>
            <div className="startup-inner">
                {/* <div className="startup-logo">
                    <span>GL</span>
                </div> */}

                <h1 className="startup-title">
                    {t?.hi1 || "Hi!"} <br />
                    <span className="startup-title-accent">
                        {t?.hi2 || "Welcome to Huihong Lin's portfolio"}
                    </span>
                </h1>

                <div className="startup-actions">
                    <button
                        type="button"
                        className="startup-enter-btn"
                        onClick={handleEnter}
                        disabled={leaving}
                    >
                        {t?.sectionToggleShow || "Enter"}
                    </button>
                </div>

                <div className="startup-hint">
                    <span>↓</span>
                </div>
            </div>
        </section>
    );
}