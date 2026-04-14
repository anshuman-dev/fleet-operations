"use client";

import { useEffect, useRef, useState } from "react";
import type { Deployment } from "@/lib/types";
import { mapPinColor } from "@/lib/status";
import { format } from "date-fns";

interface FleetMapProps {
  deployments: Deployment[];
  onSelect?: (dep: Deployment) => void;
}

export function FleetMap({ deployments, onSelect }: FleetMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const [ready, setReady] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    import("mapbox-gl").then((mapboxgl) => {
      if (!token || token === "your_mapbox_token") {
        setReady(true);
        return;
      }

      mapboxgl.default.accessToken = token;

      const map = new mapboxgl.default.Map({
        container: containerRef.current!,
        style: "mapbox://styles/mapbox/light-v11",
        center: [10, 47],
        zoom: 3.6,
        attributionControl: false,
      });

      map.addControl(new mapboxgl.default.AttributionControl({ compact: true }));

      map.on("load", () => {
        deployments.forEach((dep) => {
          if (!dep.robot) return;
          const color = mapPinColor[dep.robot.status];

          // Outer wrapper — Mapbox owns this element's transform for positioning.
          // Never apply transforms to it directly; use the inner dot instead.
          const el = document.createElement("div");
          el.style.cssText = `width:20px;height:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;`;

          const dot = document.createElement("div");
          dot.style.cssText = `
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: ${color};
            border: 2px solid #fff;
            box-shadow: 0 0 0 3px ${color}40, 0 1px 4px rgba(0,0,0,0.18);
            transition: width 0.15s ease, height 0.15s ease, box-shadow 0.15s ease;
          `;
          el.appendChild(dot);

          el.addEventListener("mouseenter", () => {
            dot.style.width = "16px";
            dot.style.height = "16px";
            dot.style.boxShadow = `0 0 0 4px ${color}50, 0 2px 8px rgba(0,0,0,0.2)`;
          });
          el.addEventListener("mouseleave", () => {
            dot.style.width = "12px";
            dot.style.height = "12px";
            dot.style.boxShadow = `0 0 0 3px ${color}40, 0 1px 4px rgba(0,0,0,0.18)`;
          });

          const popup = new mapboxgl.default.Popup({ offset: 16, closeButton: false, maxWidth: "220px" })
            .setHTML(`
              <div style="padding:12px 14px;font-family:var(--font-sans),system-ui,sans-serif;">
                <div style="font-size:10px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#595959;margin-bottom:5px;">
                  ${dep.robot.name} · ${dep.robot.model}
                </div>
                <div style="font-size:13px;font-weight:600;color:#0a0a0a;letter-spacing:-0.02em;line-height:1.3;margin-bottom:2px;">
                  ${dep.client_name}
                </div>
                <div style="font-size:12px;color:#595959;margin-bottom:6px;">${dep.location_name}</div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <span style="width:6px;height:6px;border-radius:50%;background:${color};display:inline-block;flex-shrink:0;"></span>
                  <span style="font-size:11px;color:${color};font-weight:500;">${dep.robot.status.replace("_", " ")}</span>
                </div>
              </div>
            `);

          new mapboxgl.default.Marker({ element: el })
            .setLngLat([dep.lng, dep.lat])
            .setPopup(popup)
            .addTo(map);

          el.addEventListener("click", () => onSelect?.(dep));

          if (dep.robot.status === "in_transit") {
            let faded = false;
            const pulse = setInterval(() => {
              dot.style.opacity = faded ? "1" : "0.4";
              faded = !faded;
            }, 900);
            map.on("remove", () => clearInterval(pulse));
          }
        });

        setReady(true);
      });

      mapRef.current = map;
    });

    return () => {
      if (mapRef.current) {
        (mapRef.current as { remove: () => void }).remove();
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!token || token === "your_mapbox_token") {
    return (
      <div className="w-full h-full bg-[#f5f5f5] flex flex-col items-center justify-center gap-3 border border-border">
        <div className="text-sm font-medium text-foreground">Map preview</div>
        <div className="text-xs text-muted-foreground text-center max-w-xs">
          Add your Mapbox token to <code className="font-mono bg-muted px-1 text-xs">.env.local</code>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-px bg-border w-full max-w-sm">
          {deployments.map((dep) => (
            <button
              key={dep.id}
              onClick={() => onSelect?.(dep)}
              className="text-left px-3 py-2.5 bg-white hover:bg-[#f5f5f5] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-0.5">
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: mapPinColor[dep.robot?.status ?? "at_hq"] }} />
                <span className="text-[12px] font-medium text-foreground">{dep.robot?.name}</span>
              </div>
              <div className="text-[11px] text-muted-foreground pl-3.5">{dep.location_name}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full border border-border overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />
      {!ready && (
        <div className="absolute inset-0 bg-[#f5f5f5] flex items-center justify-center">
          <span className="text-xs text-muted-foreground">Loading map…</span>
        </div>
      )}
    </div>
  );
}
