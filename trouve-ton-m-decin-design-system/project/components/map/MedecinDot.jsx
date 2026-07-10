import { TagMedecin } from './TagMedecin.jsx';

// figma node: 11:54 medecin-dot (2 variants)
const __venc = (v) => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = (p) => "type=" + __venc(p.type);

export function MedecinDot(_p = {}) {
  const props = { ..._p, type: _p.type ?? "developped" };
  const __body0 = () => (
    <div className={props.className} style={{
      width: 20,
      height: 20,
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: "matrix(0.707,0.707,-0.707,0.707,10,-4.142)",
        transformOrigin: "0 0",
        width: 20,
        height: 20,
        backgroundColor: "rgb(53,44,184)",
      }} />
    </div>
  );
  const __body1 = () => (
    <div className={props.className} style={{
      width: 189,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        height: 149.284,
        display: "flex",
        flexDirection: "column",
        gap: -5,
        alignItems: "center",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          minHeight: 120,
          backgroundColor: "rgb(255,255,255)",
          boxShadow: "inset 0 0 0 0.500px rgb(209,206,255)",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          padding: "10px 10px 10px 10px",
          alignItems: "flex-start",
          flexWrap: "nowrap",
          boxSizing: "border-box",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "nowrap",
            flexShrink: 0,
            alignSelf: "stretch",
          }}>
            <span style={{
              position: "relative",
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 12,
              lineHeight: "100%",
              letterSpacing: "-0.030em",
              color: "rgb(0,0,0)",
              flexShrink: 0,
              whiteSpace: "nowrap",
            }}>{props.text1 ?? "John Doe"}</span>
            <div style={{
              position: "relative",
              width: 11,
              height: 11,
              borderRadius: 1,
              backgroundColor: "rgb(255,255,255)",
              display: "flex",
              flexDirection: "row",
              gap: 3.6666667461395264,
              padding: "3.300px 3.300px 3.300px 3.300px",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "nowrap",
              boxSizing: "border-box",
              flexShrink: 0,
            }}>
              <svg width={5} viewBox="0 0 5 5" fill="none" style={{
                position: "relative",
                width: 5,
                flexShrink: 0,
                alignSelf: "stretch",
                color: "rgb(209,206,255)",
              }}>
                <path d={"M 5.265 0.265 C 5.412 0.119 5.412 -0.119 5.265 -0.265 C 5.119 -0.412 4.881 -0.412 4.735 -0.265 L 5 0 L 5.265 0.265 Z M -0.265 4.735 C -0.411 4.881 -0.411 5.118 -0.265 5.265 C -0.118 5.411 0.119 5.411 0.266 5.265 L 0 5 L -0.265 4.735 Z M 4.735 5.265 C 4.881 5.412 5.118 5.412 5.265 5.265 C 5.411 5.119 5.411 4.881 5.265 4.735 L 5 5 L 4.735 5.265 Z M 0.265 -0.265 C 0.119 -0.411 -0.119 -0.411 -0.265 -0.265 C -0.412 -0.118 -0.412 0.119 -0.265 0.266 L 0 0 L 0.265 -0.265 Z M 5 0 L 4.735 -0.265 L -0.265 4.735 L 0 5 L 0.266 5.265 L 5.265 0.265 L 5 0 Z M 5 5 L 5.265 4.735 L 0.265 -0.265 L 0 0 L -0.265 0.266 L 4.735 5.265 L 5 5 Z"} fill="currentColor" fillRule="nonzero" />
              </svg>
            </div>
          </div>
          <TagMedecin style={{ position: "relative", flexShrink: 0 }} />
          <div style={{
            position: "relative",
            height: 20,
            backgroundColor: "rgb(255,255,255)",
            boxShadow: "inset 0 0 0 0.500px rgb(217,217,217)",
            display: "flex",
            flexDirection: "row",
            gap: 4,
            padding: "2px 4px 2px 4px",
            alignItems: "center",
            flexWrap: "nowrap",
            boxSizing: "border-box",
            flexShrink: 0,
          }}>
            <div style={{
              position: "relative",
              width: 10,
              height: 13,
              overflow: "hidden",
              flexShrink: 0,
            }}>
              <svg width={7.313} height={11.250} viewBox="0 0 7.313 11.250" fill="none" style={{
                position: "absolute",
                left: 1.094,
                top: 0.875,
                width: 7.313,
                height: 11.25,
                color: "rgb(0,0,0)",
              }}>
                <path d={"M 0.412 0.412 L 0.114 0.114 L 0.114 0.114 L 0.412 0.412 Z M 0.412 10.838 L 0.114 11.136 L 0.114 11.136 L 0.412 10.838 Z M 6.901 10.838 L 7.199 11.136 L 7.199 11.136 L 6.901 10.838 Z M 6.901 0.412 L 7.199 0.114 L 7.199 0.114 L 6.901 0.412 Z M 4.5 0 L 4.5 -0.422 L 2.813 -0.422 L 2.813 0 L 2.813 0.422 L 4.5 0.422 L 4.5 0 Z M 2.813 0 L 2.813 -0.422 C 2.162 -0.422 1.631 -0.423 1.213 -0.367 C 0.784 -0.309 0.411 -0.184 0.114 0.114 L 0.412 0.412 L 0.71 0.71 C 0.825 0.596 0.99 0.515 1.326 0.47 C 1.674 0.423 2.138 0.422 2.813 0.422 L 2.813 0 Z M 0.412 0.412 L 0.114 0.114 C -0.184 0.411 -0.309 0.784 -0.367 1.213 C -0.423 1.631 -0.422 2.162 -0.422 2.813 L 0 2.813 L 0.422 2.813 C 0.422 2.138 0.423 1.674 0.47 1.326 C 0.515 0.99 0.596 0.825 0.71 0.71 L 0.412 0.412 Z M 0 2.813 L -0.422 2.813 L -0.422 8.438 L 0 8.438 L 0.422 8.438 L 0.422 2.813 L 0 2.813 Z M 0 8.438 L -0.422 8.438 C -0.422 9.088 -0.423 9.619 -0.367 10.037 C -0.309 10.466 -0.184 10.839 0.114 11.136 L 0.412 10.838 L 0.71 10.54 C 0.596 10.425 0.515 10.26 0.47 9.924 C 0.423 9.576 0.422 9.112 0.422 8.438 L 0 8.438 Z M 0.412 10.838 L 0.114 11.136 C 0.411 11.434 0.784 11.559 1.213 11.617 C 1.631 11.673 2.162 11.672 2.813 11.672 L 2.813 11.25 L 2.813 10.828 C 2.138 10.828 1.674 10.827 1.326 10.78 C 0.99 10.735 0.825 10.654 0.71 10.54 L 0.412 10.838 Z M 2.813 11.25 L 2.813 11.672 L 4.5 11.672 L 4.5 11.25 L 4.5 10.828 L 2.813 10.828 L 2.813 11.25 Z M 4.5 11.25 L 4.5 11.672 C 5.151 11.672 5.682 11.673 6.099 11.617 C 6.529 11.559 6.902 11.434 7.199 11.136 L 6.901 10.838 L 6.602 10.54 C 6.488 10.654 6.323 10.735 5.987 10.78 C 5.639 10.827 5.175 10.828 4.5 10.828 L 4.5 11.25 Z M 6.901 10.838 L 7.199 11.136 C 7.496 10.839 7.621 10.466 7.679 10.037 C 7.735 9.619 7.734 9.088 7.734 8.438 L 7.313 8.438 L 6.891 8.438 C 6.891 9.112 6.89 9.576 6.843 9.924 C 6.798 10.26 6.717 10.425 6.602 10.54 L 6.901 10.838 Z M 7.313 8.438 L 7.734 8.438 L 7.734 2.813 L 7.313 2.813 L 6.891 2.813 L 6.891 8.438 L 7.313 8.438 Z M 7.313 2.813 L 7.734 2.813 C 7.734 2.162 7.735 1.631 7.679 1.213 C 7.621 0.784 7.496 0.411 7.199 0.114 L 6.901 0.412 L 6.602 0.71 C 6.717 0.825 6.798 0.99 6.843 1.326 C 6.89 1.674 6.891 2.138 6.891 2.813 L 7.313 2.813 Z M 6.901 0.412 L 7.199 0.114 C 6.902 -0.184 6.529 -0.309 6.099 -0.367 C 5.682 -0.423 5.151 -0.422 4.5 -0.422 L 4.5 0 L 4.5 0.422 C 5.175 0.422 5.639 0.423 5.987 0.47 C 6.323 0.515 6.488 0.596 6.602 0.71 L 6.901 0.412 Z"} fill="currentColor" fillRule="nonzero" />
              </svg>
              <svg width={2.250} height={0.563} viewBox="0 0 2.250 0.563" fill="none" style={{
                position: "absolute",
                left: 3.625,
                top: 0.875,
                width: 2.25,
                height: 0.563,
                color: "rgb(0,0,0)",
              }}>
                <path d={"M 2.25 0 L 2.627 0.189 C 2.693 0.058 2.686 -0.097 2.609 -0.222 C 2.532 -0.346 2.396 -0.422 2.25 -0.422 L 2.25 0 Z M 0 0 L 0 -0.422 C -0.146 -0.422 -0.282 -0.346 -0.359 -0.222 C -0.436 -0.097 -0.443 0.058 -0.377 0.189 L 0 0 Z M 0.281 0.563 L -0.096 0.751 C -0.025 0.894 0.121 0.984 0.281 0.984 L 0.281 0.563 Z M 1.969 0.563 L 1.969 0.984 C 2.129 0.984 2.275 0.894 2.346 0.751 L 1.969 0.563 Z M 2.25 0 L 2.25 -0.422 L 0 -0.422 L 0 0 L 0 0.422 L 2.25 0.422 L 2.25 0 Z M 0 0 L -0.377 0.189 L -0.096 0.751 L 0.281 0.563 L 0.659 0.374 L 0.377 -0.189 L 0 0 Z M 0.281 0.563 L 0.281 0.984 L 1.969 0.984 L 1.969 0.563 L 1.969 0.141 L 0.281 0.141 L 0.281 0.563 Z M 1.969 0.563 L 2.346 0.751 L 2.627 0.189 L 2.25 0 L 1.873 -0.189 L 1.591 0.374 L 1.969 0.563 Z"} fill="currentColor" fillRule="nonzero" />
              </svg>
            </div>
            <span style={{
              position: "relative",
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 11,
              whiteSpace: "nowrap",
              lineHeight: "100%",
              letterSpacing: "-0.030em",
              color: "rgb(0,0,0)",
              flexShrink: 0,
              alignSelf: "stretch",
            }}>{props.text2 ?? "01.02.03.04.05"}</span>
          </div>
          <span style={{
            position: "relative",
            fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 500,
            fontSize: 10,
            lineHeight: "100%",
            letterSpacing: "-0.030em",
            color: "rgb(114,114,114)",
            flexShrink: 0,
            alignSelf: "stretch",
            whiteSpace: "nowrap",
          }}>{props.text3 ?? "2 RUE D ENGHIEN - 75010 PARIS"}</span>
          <span style={{
            position: "relative",
            fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
            fontWeight: 500,
            fontSize: 10,
            lineHeight: "100%",
            letterSpacing: "-0.030em",
            color: "rgb(114,114,114)",
            flexShrink: 0,
            alignSelf: "stretch",
            whiteSpace: "nowrap",
          }}>{props.text4 ?? "Catégorie 1"}</span>
        </div>
        <div style={{
          position: "absolute",
          left: 0,
          top: 0,
          transform: "matrix(0.707,0.707,-0.707,0.707,94.500,121)",
          transformOrigin: "0 0",
          width: 20,
          height: 20,
          backgroundColor: "rgb(53,44,184)",
        }} />
      </div>
    </div>
  );
  const __impls = {
    // figma: type=Default
    "type=default": __body0,
    // figma: type=developped
    "type=developped": __body1,
  };
  return (__impls[__vkey(props)] ?? __body1)();
}
export default MedecinDot;
