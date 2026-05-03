import React, { useState } from "react";
import FormCard from "../components/FormCard.jsx";
import MapPicker from "../components/MapPicker.jsx";

export default function AddColocationPage() {
  const [address, setAddress] = useState("");
  const [lat, setLat] = useState(27.1536);
  const [lng, setLng] = useState(-13.2033);

  const handleLocationSelect = (loc) => {
    setLat(loc.lat);
    setLng(loc.lng);
    if (loc.address) {
      setAddress(loc.address);
    }
  };

  return (
    <FormCard title="Ajouter colocation" subtitle="Le contact se fait uniquement via le chat interne.">
      <input className="input" placeholder="Titre" />
      <input className="input" placeholder="Ville" />
      <input className="input" placeholder="Quartier" />
      <input 
        className="input" 
        placeholder="Adresse" 
        value={address} 
        onChange={(e) => setAddress(e.target.value)} 
      />
      <input className="input" type="number" placeholder="Prix" />
      <input className="input" type="number" placeholder="Nombre colocataires" />
      <select className="input" defaultValue="">
        <option value="" disabled>Genre</option>
        <option>Filles</option>
        <option>Garçons</option>
        <option>Mixte</option>
      </select>
      <select className="input" defaultValue="">
        <option value="" disabled>Disponibilité</option>
        <option>Immédiate</option>
        <option>Dans 1 semaine</option>
        <option>Dans 1 mois</option>
      </select>
      <input className="input" placeholder="Équipements: Wifi, cuisine..." style={{gridColumn: "1 / -1"}} />
      
      <MapPicker initialLat={lat} initialLng={lng} onLocationSelect={handleLocationSelect} />
      
      <input className="input" type="file" multiple style={{gridColumn: "1 / -1", marginTop: "12px"}} />
      <textarea className="textarea" placeholder="Description" style={{gridColumn:"1 / -1"}} />
      <button className="btn" style={{gridColumn:"1 / -1"}}>Publier colocation</button>
    </FormCard>
  );
}
