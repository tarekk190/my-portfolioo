import type { FieldTest } from "@/content/content";

/** An inspection stamp: ink for PASSED / VERIFIED, orange for IN PROGRESS. */
export default function Stamp({
  main,
  sub,
  kind = "ink",
  className = "",
}: {
  main: string;
  sub: string;
  kind?: "ink" | "progress";
  className?: string;
}) {
  return (
    <p className={`stamp ${className}`} data-kind={kind}>
      <span className="stamp__main">{main}</span>
      <span className="stamp__sub">{sub}</span>
    </p>
  );
}

export const testStamp = (test: FieldTest) => ({
  main: test.stamp,
  sub: `${test.id} · TH-01 QA`,
  kind: test.stamp === "PASSED" ? ("ink" as const) : ("progress" as const),
});
