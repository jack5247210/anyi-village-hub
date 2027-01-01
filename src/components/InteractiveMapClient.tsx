"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MAP_CATEGORIES,
  type MapCategory,
  type MapPoint,
} from "@/data/mapPoints";
import { VILLAGE_INFO } from "@/data/village";

interface InteractiveMapClientProps {
  points: MapPoint[];
  activeCategory: "all" | MapCategory;
  selectedId: string | null;
  onSelect: (point: MapPoint) => void;
}

function getCategoryColor(category: MapCategory): string {
  if (category === "shelter" || category === "aed") return "#B3261E";
  return "#1F4E79";
}

export default function InteractiveMapClient({
  points,
  activeCategory,
  selectedId,
  onSelect,
}: InteractiveMapClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [VILLAGE_INFO.mapCenter.lat, VILLAGE_INFO.mapCenter.lng],
      zoom: VILLAGE_INFO.mapCenter.zoom,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = layerGroupRef.current;
    const map = mapRef.current;
    if (!layer || !map) return;

    layer.clearLayers();

    // Draw connected route polyline only when inspecting a specific garbage truck trip
    if (activeCategory === "garbage") {
      const garbageStops = points
        .filter((p) => p.categories.includes("garbage") && p.routeOrder != null)
        .sort((a, b) => (a.routeOrder ?? 0) - (b.routeOrder ?? 0));

      if (garbageStops.length >= 2) {
        const latlngs = garbageStops.map(
          (s) => [s.lat, s.lng] as [number, number]
        );
        L.polyline(latlngs, {
          color: "#1F4E79",
          weight: 3.5,
          opacity: 0.85,
          dashArray: "7, 7",
        }).addTo(layer);
      }
    }

    points.forEach((pt) => {
      const displayCategory =
        activeCategory !== "all" && pt.categories.includes(activeCategory)
          ? activeCategory
          : pt.categories[0];
      const color = getCategoryColor(displayCategory);
      const isSelected = pt.id === selectedId;
      const isGarbageStop = pt.routeOrder != null;
      const size = isSelected ? 34 : isGarbageStop ? 28 : 24;

      const innerContent = isGarbageStop
        ? `<span style="color:#ffffff;font-size:12px;font-weight:700;line-height:1;">${pt.routeOrder}</span>`
        : `<div style="width:7px;height:7px;border-radius:9999px;background:#ffffff;"></div>`;

      const icon = L.divIcon({
        className: "anyi-map-pin",
        html: `<div style="
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:${color};
          border:2.5px solid #ffffff;
          box-shadow:0 3px 10px rgba(15,23,42,0.32);
          display:flex;
          align-items:center;
          justify-content:center;
          transform:${isSelected ? "scale(1.15)" : "scale(1)"};
          transition:transform 0.15s ease;
        ">${innerContent}</div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([pt.lat, pt.lng], { icon })
        .addTo(layer)
        .on("click", () => {
          onSelect(pt);
        });

      marker.bindTooltip(pt.name, {
        direction: "top",
        offset: [0, -14],
      });
    });

    if (points.length >= 2 && activeCategory === "garbage") {
      const bounds = L.latLngBounds(points.map((p) => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [32, 32], maxZoom: 17 });
    } else if (selectedId) {
      const target = points.find((p) => p.id === selectedId);
      if (target) {
        map.panTo([target.lat, target.lng], { animate: true });
      }
    }
  }, [points, activeCategory, selectedId, onSelect]);

  return (
    <div
      ref={containerRef}
      className="h-[360px] w-full rounded-[8px] border border-[var(--color-border)] z-0 sm:h-[420px]"
    />
  );
}
