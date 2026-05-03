import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in react-leaflet
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

function LocationMarker({ position, setPosition, onLocationChange }) {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      if (onLocationChange) {
        onLocationChange(e.latlng.lat, e.latlng.lng);
      }
    },
  });

  // Re-center map when position changes from outside (e.g. address search result)
  useEffect(() => {
    if (position) {
      map.flyTo(position, map.getZoom());
    }
  }, [position, map]);

  return position === null ? null : (
    <Marker position={position}></Marker>
  );
}

export default function MapPicker({
  initialLat = 27.1536,
  initialLng = -13.2033,
  onLocationSelect,
}) {
  const [position, setPosition] = useState(null);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  // Address search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchMessage, setSearchMessage] = useState(""); // "" | "Adresse introuvable" | "Erreur lors de la recherche"

  // ── Reverse geocoding (click on map) ──────────────────────────────────────
  const handleLocationChange = async (lat, lng) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
      );
      if (!response.ok) throw new Error("Failed to fetch address");
      const data = await response.json();
      const fetchedAddress = data.display_name || "Adresse inconnue";
      setAddress(fetchedAddress);

      if (onLocationSelect) {
        onLocationSelect({ lat, lng, address: fetchedAddress });
      }
    } catch (error) {
      console.error("Reverse geocoding failed:", error);
      setAddress("Impossible de récupérer l'adresse (Erreur réseau/API)");
      if (onLocationSelect) {
        onLocationSelect({ lat, lng, address: "" });
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Forward geocoding (search by address text) ────────────────────────────
  const handleSearch = async () => {
    const query = searchQuery.trim();
    if (!query) return;

    setSearchLoading(true);
    setSearchMessage("");

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`
      );
      if (!response.ok) throw new Error("API error");
      const results = await response.json();

      if (!results || results.length === 0) {
        setSearchMessage("Adresse introuvable");
        setSearchLoading(false);
        return;
      }

      const first = results[0];
      const lat = parseFloat(first.lat);
      const lng = parseFloat(first.lon);
      const displayName = first.display_name;

      // Move marker + update displayed address
      setPosition({ lat, lng });
      setAddress(displayName);
      setSearchMessage("");

      // Notify parent with lat, lng, and display_name
      if (onLocationSelect) {
        onLocationSelect({ lat, lng, address: displayName });
      }
    } catch (error) {
      console.error("Address search failed:", error);
      setSearchMessage("Erreur lors de la recherche");
    } finally {
      setSearchLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div style={{ display: "grid", gap: "12px", width: "100%", gridColumn: "1 / -1" }}>
      <label style={{ fontWeight: 600, color: "#24303A" }}>
        Choisir localisation sur la carte
      </label>

      {/* ── Address search bar ── */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <input
          id="map-address-search"
          type="text"
          className="input"
          placeholder="Rechercher une adresse"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={searchLoading}
          style={{ flex: 1, margin: 0 }}
        />
        <button
          id="map-address-search-btn"
          type="button"
          className="btn"
          onClick={handleSearch}
          disabled={searchLoading}
          style={{
            padding: "10px 20px",
            whiteSpace: "nowrap",
            margin: 0,
            opacity: searchLoading ? 0.7 : 1,
            cursor: searchLoading ? "not-allowed" : "pointer",
          }}
        >
          {searchLoading ? "..." : "Chercher"}
        </button>
      </div>

      {/* ── Feedback message ── */}
      {searchMessage && (
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            color:
              searchMessage === "Adresse introuvable" ? "#B45309" : "#DC2626",
            background:
              searchMessage === "Adresse introuvable" ? "#FFFBEB" : "#FEF2F2",
            border: `1px solid ${
              searchMessage === "Adresse introuvable" ? "#FDE68A" : "#FECACA"
            }`,
            borderRadius: "8px",
            padding: "8px 12px",
          }}
        >
          {searchMessage}
        </p>
      )}

      {/* ── Map ── */}
      <div
        style={{
          height: "300px",
          width: "100%",
          borderRadius: "16px",
          overflow: "hidden",
          zIndex: 1,
          border: "1px solid #E5E7EB",
        }}
      >
        <MapContainer
          center={[initialLat, initialLng]}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker
            position={position}
            setPosition={setPosition}
            onLocationChange={handleLocationChange}
          />
        </MapContainer>
      </div>

      {/* ── Selected location info ── */}
      {position && (
        <div
          style={{
            padding: "12px",
            background: "#F8FAFC",
            borderRadius: "12px",
            border: "1px solid #E2E8F0",
            fontSize: "14px",
          }}
        >
          <strong>Coordonnées :</strong> {position.lat.toFixed(4)},{" "}
          {position.lng.toFixed(4)}
          <br />
          <strong>Adresse :</strong>{" "}
          {loading ? "Recherche en cours..." : address}
        </div>
      )}
    </div>
  );
}
