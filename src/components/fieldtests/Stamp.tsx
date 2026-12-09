import type { FieldTest } from "@/content/content";

/** The inspection stamp: ink "PASSED" or orange "IN PROGRESS". */
export default function Stamp({ test, className = "" }: { test: FieldTest; className?: string }) {
  const kind = test.stamp === "PASSED" ? "passed" : "progress";
  return (
    <p className={`stamp ${className}`} data-kind={kind}>
      <span className="stamp__main">{test.stamp}</span>
      <span className="stamp__sub">{test.id} · TH-01 QA</span>
    </p>
  );
}
