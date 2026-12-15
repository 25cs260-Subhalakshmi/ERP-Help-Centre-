
"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X, Sparkles } from "lucide-react";

export type GuideStep = {
  target: string;
  title: string;
  description: string;
};

type GuideMeProps = {
  steps: GuideStep[];
  enabled: boolean;
  onEnabledChange: (enabled: boolean) => void;
};

export default function GuideMe({
  steps,
  enabled,
  onEnabledChange,
}: GuideMeProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);

  const current = steps[stepIndex];

  const finish = useCallback(() => {
    onEnabledChange(false);
    setStepIndex(0);
  }, [onEnabledChange]);

  const updatePosition = useCallback(() => {
    if (!enabled || !current) return;

    const element = document.querySelector<HTMLElement>(
      `[data-guide="${current.target}"]`
    );

    if (!element) {
      setRect(null);
      return;
    }

    setRect(element.getBoundingClientRect());
  }, [enabled, current]);

  useEffect(() => {
    if (!enabled || !current) {
      setRect(null);
      return;
    }

    const target = document.querySelector<HTMLElement>(
      `[data-guide="${current.target}"]`
    );

    target?.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "nearest",
    });

    const timer = window.setTimeout(updatePosition, 400);

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [enabled, stepIndex, current, updatePosition]);

  useEffect(() => {
    if (!enabled || !current) return;

    const element = document.querySelector<HTMLElement>(
      `[data-guide="${current.target}"]`
    );

    if (!element) return;

    const previous = {
      position: element.style.position,
      zIndex: element.style.zIndex,
      boxShadow: element.style.boxShadow,
      borderRadius: element.style.borderRadius,
    };

    element.style.position = "relative";
    element.style.zIndex = "10002";
    element.style.borderRadius = "10px";
    element.style.boxShadow =
      "0 0 0 4px #22d3d0, 0 0 0 7px rgba(34,211,208,.35)";

    return () => {
      element.style.position = previous.position;
      element.style.zIndex = previous.zIndex;
      element.style.boxShadow = previous.boxShadow;
      element.style.borderRadius = previous.borderRadius;
    };
  }, [enabled, current]);

  if (!enabled || !current) return null;

  const next = () => {
    if (stepIndex === steps.length - 1) {
      finish();
    } else {
      setStepIndex((value) => value + 1);
    }
  };

  return (
    <div className="guide-layer">
      <div className="guide-backdrop" />

      <div className="guide-card">
        <div className="guide-card-top">
          <span>
            <Sparkles size={16} />
            GUIDE ME
          </span>

          <button
            className="guide-close"
            onClick={finish}
            aria-label="Exit guide"
          >
            <X size={18} />
          </button>
        </div>

        <p className="guide-count">
          STEP {stepIndex + 1} OF {steps.length}
        </p>

        <h3>{current.title}</h3>

        <p className="guide-description">
          {current.description}
        </p>

        <div className="guide-progress">
          <span
            style={{
              width: `${((stepIndex + 1) / steps.length) * 100}%`,
            }}
          />
        </div>

        <div className="guide-actions">
          <button
            className="button-quiet"
            onClick={() =>
              setStepIndex((value) => Math.max(0, value - 1))
            }
            disabled={stepIndex === 0}
          >
            <ArrowLeft size={15} />
            Back
          </button>

          <button className="button-primary" onClick={next}>
            {stepIndex === steps.length - 1 ? "Finish" : "Next"}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
