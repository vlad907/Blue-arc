import React from "react";
import type { ServiceKey } from "@/lib/services-data";

const vars = (v: Record<string, string | number>) => v as React.CSSProperties;

const CLIENTS: [number, number][] = [
  [18, 30],
  [30, 72],
  [47, 18],
  [66, 76],
  [78, 34],
  [86, 62],
];

/**
 * Looping mini-illustration for a service (CSS under ".fx" in globals.css).
 * The animation only runs while an ancestor has the class "play".
 */
export default function ServiceStage({ kind }: { kind: ServiceKey }) {
  switch (kind) {
    case "it":
      return (
        <div className="fx fx-it" aria-hidden="true">
          {["FRONT-DESK", "OFFICE-PC-2", "PRINTER", "LAPTOP-07"].map((name, i) => (
            <div className="pc" key={name} style={vars({ "--i": i })}>
              <i className="dot" />
              {name}
              <em>FIXED</em>
            </div>
          ))}
        </div>
      );
    case "wifi":
      return (
        <div className="fx fx-wifi" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span className="wave" key={i} style={vars({ "--i": i })} />
          ))}
          {CLIENTS.map(([x, y], i) => (
            <span className="cl" key={i} style={vars({ left: `${x}%`, top: `${y}%`, "--i": i })} />
          ))}
          <span className="ap" />
          <span className="tag">COVERAGE</span>
          <span className="bars">
            {[8, 12, 17, 22].map((h, i) => (
              <i key={h} style={vars({ height: `${h}px`, "--i": i })} />
            ))}
          </span>
        </div>
      );
    case "srv":
      return (
        <div className="fx fx-srv" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <div className="ru" key={i}>
              <b style={vars({ "--i": i })} />
              <b style={vars({ "--i": i + 2 })} />
              <span />
            </div>
          ))}
          <div className="bk">
            BACKUP
            <span className="bk-track">
              <i />
            </span>
            <span className="bk-pct" />
          </div>
        </div>
      );
    case "cam":
      return (
        <div className="fx fx-cam" aria-hidden="true">
          <div className="room">
            <span className="cone" />
            <span className="who" />
            <span className="box" />
            <span className="lens" />
          </div>
          <span className="rec">
            <i />
            REC
          </span>
        </div>
      );
    case "cable":
      return (
        <div className="fx fx-cable" aria-hidden="true">
          <div className="ports">
            {Array.from({ length: 24 }, (_, i) => (
              <i key={i} style={vars({ "--i": i })} />
            ))}
          </div>
          <div className="cert">
            <span className="a">TERMINATING…</span>
            <span className="b">24 / 24 LABELED</span>
          </div>
        </div>
      );
    case "av":
      return (
        <div className="fx fx-av" aria-hidden="true">
          <div className="avwall">
            {Array.from({ length: 6 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <span className="av-tag">
            VIDEO WALLS BY <b>BLUVU</b>
          </span>
        </div>
      );
  }
}
