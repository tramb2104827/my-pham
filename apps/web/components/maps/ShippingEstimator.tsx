"use client";

import { useMutation } from "@tanstack/react-query";
import { MapPin, RefreshCw } from "lucide-react";
import { useState } from "react";
import dynamic from "next/dynamic";
import { api } from "../../lib/api";

const Map = dynamic(() => import("react-map-gl").then((mod) => mod.default), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-blush-50">
      <p className="text-cocoa/60">Đang tải bản đồ...</p>
    </div>
  ),
});

const Marker = dynamic(
  () => import("react-map-gl").then((mod) => mod.Marker),
  { ssr: false }
);

const defaultCoords = {
  latitude: 10.762622,
  longitude: 106.660172,
};

export function ShippingEstimator() {
  const [coords, setCoords] = useState(defaultCoords);
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const quoteMutation = useMutation({
    mutationFn: () => api.quoteShipping(coords),
  });

  return (
    <section className="rounded-3xl border border-blush-100 bg-white/95 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-blush-400">
            Tính phí giao hàng
          </p>
          <h2 className="font-display text-2xl text-cocoa">Định vị nhận hàng</h2>
        </div>
        <button
          onClick={() => setCoords(defaultCoords)}
          className="inline-flex items-center gap-2 text-sm text-blush-500"
        >
          <RefreshCw className="h-4 w-4" /> Đặt lại
        </button>
      </div>
      <div className="mt-4 h-[320px] overflow-hidden rounded-2xl">
        {mapboxToken ? (
          <Map
            mapboxAccessToken={mapboxToken}
            initialViewState={{ ...coords, zoom: 11 }}
            mapStyle="mapbox://styles/mapbox/light-v11"
            onClick={(event) => {
              setCoords({
                latitude: event.lngLat.lat,
                longitude: event.lngLat.lng,
              });
            }}
          >
            <Marker latitude={coords.latitude} longitude={coords.longitude} anchor="bottom">
              <MapPin className="h-8 w-8 text-blush-500" />
            </Marker>
          </Map>
        ) : (
          <div className="flex h-full items-center justify-center bg-blush-50 text-cocoa/60">
            <div className="text-center">
              <MapPin className="mx-auto h-12 w-12 mb-2" />
              <p>Vui lòng cấu hình NEXT_PUBLIC_MAPBOX_TOKEN</p>
              <p className="text-sm mt-2">
                Tọa độ: {coords.latitude.toFixed(4)}, {coords.longitude.toFixed(4)}
              </p>
            </div>
          </div>
        )}
      </div>
      <button
        className="mt-4 w-full rounded-full bg-cocoa py-3 text-white disabled:opacity-60"
        onClick={() => quoteMutation.mutate()}
        disabled={quoteMutation.isPending}
      >
        Ước tính phí ship
      </button>
      {quoteMutation.data && (
        <div className="mt-4 rounded-2xl bg-blush-50 p-4 text-cocoa">
          <p>
            Khoảng cách:{" "}
            <strong>{quoteMutation.data.distanceKm?.toFixed(2)} km</strong>
          </p>
          <p>
            Phí vận chuyển:{" "}
            <strong>{quoteMutation.data.fee?.toLocaleString("vi-VN")}₫</strong>
          </p>
        </div>
      )}
    </section>
  );
}

