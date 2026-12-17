import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import {
  JABODETABEK_GEOJSON_FEATURES,
  JabodetabekRegionFeature,
  REGION_LABEL_ANCHORS,
} from '../data/jabodetabekGeoJson';
import { RegionItem } from '../data/proposalData';

interface JabodetabekRealMapProps {
  selectedRegionKey: RegionItem['key'];
  onSelectRegion: (key: RegionItem['key']) => void;
}

const REGION_PALETTE: Record<
  RegionItem['key'],
  { fill: string; stroke: string; selectedFill: string; selectedStroke: string; badgeAccent: string }
> = {
  jakarta: {
    fill: '#0167D2',
    stroke: '#043CA1',
    selectedFill: '#043CA1',
    selectedStroke: '#022B75',
    badgeAccent: '#0167D2',
  },
  bekasi: {
    fill: '#22BC16',
    stroke: '#15803D',
    selectedFill: '#15803D',
    selectedStroke: '#14532D',
    badgeAccent: '#15803D',
  },
  tangerang: {
    fill: '#22BC16',
    stroke: '#15803D',
    selectedFill: '#15803D',
    selectedStroke: '#14532D',
    badgeAccent: '#15803D',
  },
  bogor: {
    fill: '#E60404',
    stroke: '#B91C1C',
    selectedFill: '#DC2626',
    selectedStroke: '#991B1B',
    badgeAccent: '#DC2626',
  },
  depok: {
    fill: '#E60404',
    stroke: '#B91C1C',
    selectedFill: '#DC2626',
    selectedStroke: '#991B1B',
    badgeAccent: '#DC2626',
  },
};

function getPolygonStyle(
  regionKey: RegionItem['key'],
  isSelected: boolean,
  isHovered = false
): L.PathOptions {
  const palette = REGION_PALETTE[regionKey];
  if (isSelected) {
    return {
      fillColor: palette.selectedFill,
      fillOpacity: 0.42,
      color: palette.selectedStroke,
      weight: 2.2,
      opacity: 0.96,
    };
  }
  return {
    fillColor: palette.fill,
    fillOpacity: isHovered ? 0.28 : 0.14,
    color: palette.stroke,
    weight: isHovered ? 1.8 : 1.15,
    opacity: isHovered ? 0.92 : 0.74,
  };
}

function buildMarkerHtml(
  regionKey: RegionItem['key'],
  shortLabel: string,
  sharePct: number,
  isSelected: boolean
): string {
  const palette = REGION_PALETTE[regionKey];
  const bg = isSelected ? palette.selectedFill : '#FFFFFF';
  const text = isSelected ? '#FFFFFF' : '#0F172A';
  const subText = isSelected ? '#FFFFFF' : palette.badgeAccent;
  const border = isSelected ? palette.selectedStroke : '#CBD5E1';
  const shadow = isSelected
    ? '0 4px 12px rgba(4, 60, 161, 0.26)'
    : '0 2px 6px rgba(15, 23, 42, 0.12)';

  return `<button type="button" aria-label="Pilih wilayah ${shortLabel}" style="
    display:inline-flex;
    align-items:center;
    gap:5px;
    padding:3px 7px;
    border-radius:4px;
    background:${bg};
    color:${text};
    border:1px solid ${border};
    box-shadow:${shadow};
    font-family:Inter,system-ui,sans-serif;
    font-size:10px;
    font-weight:700;
    line-height:1.15;
    white-space:nowrap;
    cursor:pointer;
    transform:translate(-50%,-50%);
  "><span>${shortLabel}</span><span style="color:${subText};font-weight:800;">${sharePct}%</span></button>`;
}

export const JabodetabekRealMap: React.FC<JabodetabekRealMapProps> = ({
  selectedRegionKey,
  onSelectRegion,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const geoLayerRef = useRef<L.GeoJSON | null>(null);
  const boundsRef = useRef<L.LatLngBounds | null>(null);
  const markersRef = useRef<Map<RegionItem['key'], L.Marker>>(new Map());
  const onSelectRef = useRef(onSelectRegion);
  const selectedRef = useRef(selectedRegionKey);

  useEffect(() => {
    onSelectRef.current = onSelectRegion;
  }, [onSelectRegion]);

  useEffect(() => {
    selectedRef.current = selectedRegionKey;
  }, [selectedRegionKey]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [-6.29, 106.82],
      zoom: 10,
      minZoom: 9,
      maxZoom: 13,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: false,
    });

    // Real map tile layer (Esri World Light Gray Base) without noisy place-name labels or API-key watermarks
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 16,
      }
    ).addTo(map);

    const featureCollection: GeoJSON.FeatureCollection = {
      type: 'FeatureCollection',
      features: JABODETABEK_GEOJSON_FEATURES as unknown as GeoJSON.Feature[],
    };

    const geoLayer = L.geoJSON(featureCollection, {
      style: (feature) => {
        const props = (feature as JabodetabekRegionFeature | undefined)?.properties;
        const key = props?.regionKey ?? 'jakarta';
        return getPolygonStyle(key, key === selectedRef.current, false);
      },
      onEachFeature: (feature, layer) => {
        const props = (feature as JabodetabekRegionFeature).properties;
        const regionKey = props.regionKey;

        layer.on({
          mouseover: () => {
            if (layer instanceof L.Path) {
              layer.setStyle(getPolygonStyle(regionKey, regionKey === selectedRef.current, true));
            }
          },
          mouseout: () => {
            if (layer instanceof L.Path) {
              layer.setStyle(getPolygonStyle(regionKey, regionKey === selectedRef.current, false));
            }
          },
          click: () => {
            onSelectRef.current(regionKey);
          },
        });
      },
    }).addTo(map);

    const bounds = geoLayer.getBounds();
    if (bounds.isValid()) {
      boundsRef.current = bounds;
      map.fitBounds(bounds, { padding: [18, 18] });
    }

    const markerMap = new Map<RegionItem['key'], L.Marker>();
    REGION_LABEL_ANCHORS.forEach((anchor) => {
      const icon = L.divIcon({
        className: 'jabodetabek-region-marker',
        html: buildMarkerHtml(
          anchor.key,
          anchor.shortLabel,
          anchor.sharePct,
          anchor.key === selectedRef.current
        ),
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      const marker = L.marker([anchor.lat, anchor.lng], {
        icon,
        keyboard: false,
      }).addTo(map);

      marker.on('click', () => {
        onSelectRef.current(anchor.key);
      });

      markerMap.set(anchor.key, marker);
    });

    mapRef.current = map;
    geoLayerRef.current = geoLayer;
    markersRef.current = markerMap;

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            map.invalidateSize({ animate: false });
          })
        : null;
    resizeObserver?.observe(el);

    return () => {
      resizeObserver?.disconnect();
      map.remove();
      mapRef.current = null;
      geoLayerRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const geoLayer = geoLayerRef.current;
    if (geoLayer) {
      geoLayer.eachLayer((layer) => {
        if (layer instanceof L.Path) {
          const feat = (layer as L.Layer & { feature?: JabodetabekRegionFeature }).feature;
          const key = feat?.properties?.regionKey ?? 'jakarta';
          const isSelected = key === selectedRegionKey;
          layer.setStyle(getPolygonStyle(key, isSelected, false));
          if (isSelected) {
            layer.bringToFront();
          }
        }
      });
    }

    REGION_LABEL_ANCHORS.forEach((anchor) => {
      const marker = markersRef.current.get(anchor.key);
      if (marker) {
        marker.setIcon(
          L.divIcon({
            className: 'jabodetabek-region-marker',
            html: buildMarkerHtml(
              anchor.key,
              anchor.shortLabel,
              anchor.sharePct,
              anchor.key === selectedRegionKey
            ),
            iconSize: [0, 0],
            iconAnchor: [0, 0],
          })
        );
        marker.setZIndexOffset(anchor.key === selectedRegionKey ? 500 : 100);
      }
    });
  }, [selectedRegionKey]);

  const handleResetView = () => {
    if (mapRef.current && boundsRef.current) {
      mapRef.current.fitBounds(boundsRef.current, { padding: [18, 18] });
    }
  };

  return (
    <div className="relative w-full h-[320px] sm:h-[360px] rounded-md overflow-hidden border border-slate-200 bg-slate-100">
      <div
        ref={containerRef}
        data-testid="jabodetabek-real-map"
        className="w-full h-full"
        role="region"
        aria-label="Peta interaktif wilayah Jabodetabek berbasis peta asli tanpa label ramai"
      />

      {/* Minimal Zoom & Reset Controls */}
      <div className="no-print absolute top-2.5 right-2.5 z-[400] flex flex-col gap-1">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          aria-label="Perbesar peta"
          className="w-7 h-7 rounded bg-white/95 hover:bg-slate-50 border border-slate-300 text-slate-800 flex items-center justify-center shadow-xs cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          aria-label="Perkecil peta"
          className="w-7 h-7 rounded bg-white/95 hover:bg-slate-50 border border-slate-300 text-slate-800 flex items-center justify-center shadow-xs cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleResetView}
          aria-label="Reset tampilan peta Jabodetabek"
          title="Reset tampilan peta"
          className="w-7 h-7 rounded bg-white/95 hover:bg-slate-50 border border-slate-300 text-slate-800 flex items-center justify-center shadow-xs cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Clean Source Attribution */}
      <div className="pointer-events-none absolute bottom-2 left-2.5 z-[400] px-2 py-0.5 rounded bg-white/90 border border-slate-200/80 text-[10px] text-slate-600">
        Sumber Peta: Esri World Light Gray (Tanpa Label) · Batas Wilayah: OpenStreetMap
      </div>
    </div>
  );
};
