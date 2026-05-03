import React, { useState } from "react";
import FormCard from "../components/FormCard.jsx";
import MapPicker from "../components/MapPicker.jsx";

export default function AddHousingPage() {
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
    <FormCard title="Ajouter logement" subtitle="Les étudiants contacteront le propriétaire via le chat interne.">
      <input className="input" placeholder="Titre" />
      <select className="input" defaultValue="">
        <option value="" disabled>Type</option>
        <option>Studio</option>
        <option>Appartement</option>
        <option>Chambre</option>
        <option>Résidence</option>
      </select>
      <input className="input" placeholder="Ville" />
      <input className="input" placeholder="Quartier" />
      <input 
        className="input" 
        placeholder="Adresse" 
        value={address} 
        onChange={(e) => setAddress(e.target.value)} 
      />
      <input className="input" type="number" placeholder="Prix" />
      <input className="input" placeholder="Surface" />
      <input className="input" type="number" placeholder="Nombre chambres" />
      <input className="input" placeholder="Caution" />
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
      <button className="btn" style={{gridColumn:"1 / -1"}}>Publier logement</button>
    </FormCard>
  );
}
