import React from "react";
import { SearchX } from "lucide-react";
export default function EmptyState({onReset}){return <div className="card" style={{padding:32,textAlign:"center",marginTop:24}}><SearchX size={44} color="#6B7280"/><h2>Aucun résultat trouvé</h2><p className="muted">Essaie de changer le prix, le quartier, le type ou les équipements.</p><button className="btn" onClick={onReset}>Réinitialiser les filtres</button></div>}
