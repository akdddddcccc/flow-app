import { Check, Flow, FlowSource, Fragment } from "./Glyphs";

export type FlowIconKind = "source" | "flow" | "fragment";

const GLYPH = { source: FlowSource, flow: Flow, fragment: Fragment };

export function FlowGlyph({
  kind,
  size = 16,
  color = "white",
}: {
  kind: FlowIconKind;
  size?: number;
  color?: string;
}) {
  const Glyph = GLYPH[kind];
  return <Glyph size={size} color={color} aria-hidden="true" className="block" />;
}

/** 带蓝色圆角容器的图标徽章，用于卡片 / 节点 / 列表。 */
export function FlowIcon({
  kind,
  size = 40,
  completed = false,
  selected = false,
}: {
  kind: FlowIconKind;
  size?: number;
  completed?: boolean;
  selected?: boolean;
}) {
  const radius = Math.round(size * 0.32);
  const glyphSize = Math.max(12, Math.round(size * 0.62));
  return (
    <span
      className="relative inline-grid shrink-0 place-items-center"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: completed
          ? "linear-gradient(135deg, var(--flow-blue), #e21b9f)"
          : "var(--flow-blue)",
        boxShadow: selected ? "0 0 0 3px rgba(39,72,238,0.25)" : undefined,
      }}
    >
      <FlowGlyph kind={kind} size={glyphSize} />
      {completed && (
        <span
          className="absolute -bottom-1 -right-1 grid place-items-center rounded-full"
          style={{
            width: size * 0.42,
            height: size * 0.42,
            background: "var(--flow-yellow)",
          }}
        >
          <Check size={size * 0.26} color="#000" strokeWidth={3} />
        </span>
      )}
    </span>
  );
}

export const KIND_LABEL: Record<FlowIconKind, string> = {
  source: "源",
  flow: "流",
  fragment: "灵感碎片",
};
