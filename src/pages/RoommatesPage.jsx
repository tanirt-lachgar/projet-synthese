import React, { useMemo, useState } from "react";
import { roommates } from "../data/mockData.js";
import ListingCard from "../components/ListingCard.jsx";
import FiltersPanel, { defaultFilters } from "../components/FiltersPanel.jsx";
import EmptyState from "../components/EmptyState.jsx";

function applyFilters(data, filters) {
  const text = filters.search.trim().toLowerCase();
  const filtered = data.filter((item) => {
    const searchable = `${item.title} ${item.city} ${item.area} ${item.address} ${item.type || item.gender}`.toLowerCase();
    return (!text || searchable.includes(text)) &&
      (!filters.minPrice || item.price >= Number(filters.minPrice)) &&
      (!filters.maxPrice || item.price <= Number(filters.maxPrice)) &&
      (!filters.type || item.type === filters.type) &&
      (!filters.status || item.status === filters.status) &&
      (!filters.minRating || item.rating >= Number(filters.minRating)) &&
      (!filters.rooms || (filters.rooms === "3" ? item.rooms >= 3 : item.rooms === Number(filters.rooms))) &&
      (!filters.amenity || item.amenities?.some((a) => a.toLowerCase().includes(filters.amenity.toLowerCase())));
  });
  return [...filtered].sort((a,b)=> filters.sort==="price-asc" ? a.price-b.price : filters.sort==="price-desc" ? b.price-a.price : filters.sort==="rating-desc" ? b.rating-a.rating : new Date(b.createdAt)-new Date(a.createdAt));
}

export default function RoommatesPage(){const[filters,setFilters]=useState(defaultFilters);const results=useMemo(()=>applyFilters(roommates,filters),[filters]);return <section className="container" style={{paddingTop:40,paddingBottom:40}}><div style={{marginBottom:24}}><p className="kicker">Colocation</p><h1 className="title">Offres de colocation</h1><p className="muted">Filtrage avancé pour trouver rapidement une chambre ou place en colocation.</p></div><FiltersPanel filters={filters} setFilters={setFilters} resultCount={results.length} mode="colocation"/>{results.length===0?<EmptyState onReset={()=>setFilters(defaultFilters)}/>:<div className="grid-cards" style={{marginTop:24}}>{results.map(item=><ListingCard key={item.id} item={item}/>)}</div>}</section>}
