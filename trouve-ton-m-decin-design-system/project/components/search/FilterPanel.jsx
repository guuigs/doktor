// figma node: 11:164 FilterPanel
export function FilterPanel(_p = {}) {
  const props = _p;
  return (
    <div className={props.className} style={{
      width: 350,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "inset 0 0 0 1px rgb(209,206,255)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "20px 20px 20px 20px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      color: "rgb(217,217,217)",
      ...props.style,
    }}>
      <div style={{
        position: "relative",
        width: 299,
        display: "flex",
        flexDirection: "column",
        gap: 20,
        alignItems: "flex-start",
        flexWrap: "nowrap",
        flexShrink: 0,
        alignSelf: "stretch",
      }}>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 8,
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
            alignSelf: "stretch",
          }}>Choisir une adresse / une zone</span>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 4,
            alignItems: "flex-start",
            flexWrap: "nowrap",
            flexShrink: 0,
            alignSelf: "stretch",
          }}>
            <div style={{
              position: "relative",
              backgroundColor: "rgb(244,244,244)",
              display: "flex",
              flexDirection: "row",
              gap: 10,
              padding: "8px 10px 8px 10px",
              alignItems: "center",
              flexWrap: "nowrap",
              boxSizing: "border-box",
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
                color: "rgb(192,192,192)",
                flexGrow: 1,
              }}>Rechercher une adresse...</span>
            </div>
            <span style={{
              position: "relative",
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 10,
              lineHeight: "100%",
              letterSpacing: "-0.030em",
              color: "rgb(0,0,0)",
              flexShrink: 0,
              alignSelf: "stretch",
            }}>me géolocaliser</span>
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
            }}>vous pouvez cliquer n’importe ou sur la carte</span>
          </div>
        </div>
        <svg height={1} viewBox="0 -0.500 299 1" fill="none" style={{
          position: "relative",
          height: 1,
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          <path d={"M 0 -0.5 L 0 0 L 299 0 L 299 -0.5 L 299 -1 L 0 -1 L 0 -0.5 Z"} fill="currentColor" fillRule="nonzero" />
        </svg>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          alignItems: "flex-start",
          flexWrap: "nowrap",
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 3,
            alignItems: "flex-end",
            flexWrap: "nowrap",
            flexShrink: 0,
          }}>
            <span style={{
              position: "relative",
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 12,
              whiteSpace: "nowrap",
              lineHeight: "100%",
              letterSpacing: "-0.030em",
              color: "rgb(0,0,0)",
              flexShrink: 0,
            }}>Pour une durée maximum de :</span>
            <div style={{
              position: "relative",
              height: 20,
              backgroundColor: "rgb(53,44,184)",
              display: "flex",
              flexDirection: "row",
              gap: 10,
              padding: "2px 4px 2px 4px",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "nowrap",
              boxSizing: "border-box",
              flexShrink: 0,
            }}>
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 12,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(255,255,255)",
                flexShrink: 0,
                alignSelf: "stretch",
              }}>20min</span>
            </div>
          </div>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            flexWrap: "nowrap",
            flexShrink: 0,
            alignSelf: "stretch",
          }}>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
              alignSelf: "stretch",
            }}>
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 8,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(114,114,114)",
                flexShrink: 0,
              }}>5min</span>
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 8,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(114,114,114)",
                flexShrink: 0,
              }}>60min</span>
            </div>
            <div style={{
              position: "relative",
              height: 8,
              overflow: "hidden",
              flexShrink: 0,
              alignSelf: "stretch",
            }}>
              <div style={{
                position: "absolute",
                left: 0,
                top: 2,
                width: 299,
                height: 4,
                backgroundColor: "rgb(244,244,244)",
              }} />
              <div style={{
                position: "absolute",
                left: 0,
                top: 2,
                width: 121,
                height: 4,
                backgroundColor: "rgb(53,44,184)",
              }} />
              <div style={{
                position: "absolute",
                left: 120,
                top: 0,
                width: 8,
                height: 8,
                borderRadius: 6,
                backgroundColor: "rgb(53,44,184)",
              }} />
            </div>
          </div>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            flexWrap: "nowrap",
            flexShrink: 0,
          }}>
            <span style={{
              position: "relative",
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 12,
              whiteSpace: "nowrap",
              lineHeight: "100%",
              letterSpacing: "-0.030em",
              color: "rgb(114,114,114)",
              flexShrink: 0,
            }}>Type de voyage :</span>
            <span style={{
              position: "relative",
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 12,
              whiteSpace: "nowrap",
              lineHeight: "100%",
              letterSpacing: "-0.030em",
              color: "rgb(114,114,114)",
              flexShrink: 0,
            }}>A pied</span>
            <span style={{
              position: "relative",
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 12,
              whiteSpace: "nowrap",
              lineHeight: "100%",
              letterSpacing: "-0.030em",
              color: "rgb(114,114,114)",
              flexShrink: 0,
            }}>Vélo</span>
            <span style={{
              position: "relative",
              fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
              fontWeight: 500,
              fontSize: 12,
              whiteSpace: "nowrap",
              lineHeight: "100%",
              letterSpacing: "-0.030em",
              color: "rgb(53,44,184)",
              flexShrink: 0,
            }}>Voiture</span>
          </div>
        </div>
        <svg height={1} viewBox="0 -0.500 299 1" fill="none" style={{
          position: "relative",
          height: 1,
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          <path d={"M 0 -0.5 L 0 0 L 299 0 L 299 -0.5 L 299 -1 L 0 -1 L 0 -0.5 Z"} fill="currentColor" fillRule="nonzero" />
        </svg>
        <div style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 10,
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
            alignSelf: "stretch",
          }}>Type de médecin</span>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: "6px 8px",
            alignItems: "center",
            flexWrap: "wrap",
            flexShrink: 0,
            alignSelf: "stretch",
          }}>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(0,0,0)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>tout sélectionner /desélectionner</span>
            </div>
          </div>
          <div style={{
            position: "relative",
            display: "flex",
            flexDirection: "row",
            gap: 8,
            alignItems: "center",
            flexWrap: "wrap",
            flexShrink: 0,
            alignSelf: "stretch",
          }}>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>médecin généraliste</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>cardiologue</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>dermatologue</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>gynécologue</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>ophtalmologue</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>ORL</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>pédiatre</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>psychiatre</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>radiologue</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>rhumatologue</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>allergologue</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>gériatre</span>
            </div>
            <div style={{
              position: "relative",
              display: "flex",
              flexDirection: "row",
              gap: 2,
              alignItems: "center",
              flexWrap: "nowrap",
              flexShrink: 0,
            }}>
              <div style={{
                position: "relative",
                width: 8,
                height: 8,
                backgroundColor: "rgb(244,244,244)",
                boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
                flexShrink: 0,
              }} />
              <span style={{
                position: "relative",
                fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
                fontWeight: 500,
                fontSize: 10,
                whiteSpace: "nowrap",
                lineHeight: "100%",
                letterSpacing: "-0.030em",
                color: "rgb(0,0,0)",
                flexShrink: 0,
              }}>neurologue</span>
            </div>
          </div>
        </div>
        <svg height={1} viewBox="0 -0.500 299 1" fill="none" style={{
          position: "relative",
          height: 1,
          flexShrink: 0,
          alignSelf: "stretch",
        }}>
          <path d={"M 0 -0.5 L 0 0 L 299 0 L 299 -0.5 L 299 -1 L 0 -1 L 0 -0.5 Z"} fill="currentColor" fillRule="nonzero" />
        </svg>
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
        }}>Données : annuaire santé CNAM (data.gouv.fr)</span>
      </div>
    </div>
  );
}
export default FilterPanel;
