// figma node: 11:76 tag-medecin
export function TagMedecin(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: "fit-content",
      backgroundColor: "rgb(209,206,255)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "3px 5px 3px 5px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style,
    }}>
      <span style={{
        position: "relative",
        fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
        fontWeight: 500,
        fontSize: 10,
        whiteSpace: "nowrap",
        lineHeight: "100%",
        letterSpacing: "-0.030em",
        color: "rgb(53,44,184)",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>{props.text1 ?? "médecin généraliste"}</span>
    </div>
  );
}
export default TagMedecin;
