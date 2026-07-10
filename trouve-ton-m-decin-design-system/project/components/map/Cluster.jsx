// figma node: 11:53 cluster
// Intentional extension: the source defines exactly one 30×30 cluster size with a
// plain "+" glyph and no count. `size` (small/medium/large, matching the product's
// <10 / 10-99 / 100+ groupings) and an optional `count` label are additions —
// scaling stays proportional to the sourced 30px/16px/2px ratios.
const SIZES = { small: 30, medium: 38, large: 48 };

export function Cluster(_p = {}) {
  const props = _p;
  const size = SIZES[props.size] ?? 30;
  const glyphSize = Math.round((16 / 30) * size);
  const bar = Math.max(2, Math.round((2 / 30) * size));
  const pad = Math.round((7 / 30) * size);

  return (
    <div className={props.className} style={{
      width: size,
      height: size,
      backgroundColor: "rgb(209,206,255)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: `${pad}px`,
      alignItems: "flex-start",
      justifyContent: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      {props.count ? (
        <span style={{
          fontFamily: "var(--font-sans, Geist, sans-serif)",
          fontWeight: 600,
          fontSize: Math.max(10, Math.round(size * 0.32)),
          letterSpacing: "-0.03em",
          color: "rgb(255,255,255)",
          lineHeight: 1,
        }}>{props.count}</span>
      ) : (
        <div style={{
          position: "relative",
          width: glyphSize,
          overflow: "hidden",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          <div style={{
            position: "absolute",
            left: glyphSize / 2 - bar / 2,
            top: 0,
            width: bar,
            height: glyphSize,
            backgroundColor: "rgb(255,255,255)",
          }} />
          <div style={{
            position: "absolute",
            left: glyphSize / 2 - bar / 2,
            top: glyphSize / 2 - bar / 2,
            width: bar,
            height: glyphSize,
            backgroundColor: "rgb(255,255,255)",
            transform: "rotate(90deg)",
            transformOrigin: "center",
          }} />
        </div>
      )}
    </div>
  );
}
export default Cluster;
