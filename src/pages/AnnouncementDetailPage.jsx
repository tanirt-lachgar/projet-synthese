import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, CircleDollarSign, House, MapPin, MessageCircle } from "lucide-react";
import { getAnnouncementById, owners } from "../data/mockData.js";
import OwnerCard from "../components/OwnerCard.jsx";
import MapView from "../components/MapView.jsx";

export default function AnnouncementDetailPage(){
  const { id } = useParams();
  const item = getAnnouncementById(id);
  if(!item) return <Navigate to="/404" replace/>;
  
  const owner = owners[item.ownerId] || owners[1];
  
  return (
    <section className="container" style={{paddingTop:32,paddingBottom:40}}>
      <Link to={item.category==="colocation"?"/colocation":"/annonces"} style={{color:"#2B6AB0",fontWeight:800,display:"inline-flex",gap:8,alignItems:"center",marginBottom:20}}>
        <ArrowLeft size={18}/> Retour
      </Link>
      <div className="detail-layout" style={{display:"grid",gridTemplateColumns:"minmax(0,1.25fr) minmax(320px,.75fr)",gap:24}}>
        <div style={{display:"grid",gap:24}}>
          <div className="card" style={{padding:16}}>
            <img src={item.coverImage} alt={item.title} style={{width:"100%",height:420,objectFit:"cover",borderRadius:24}}/>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginTop:12}}>
              {item.gallery.map((img,i)=><img key={i} src={img} alt="" style={{width:"100%",height:110,objectFit:"cover",borderRadius:18}}/>)}
            </div>
          </div>
          <div className="card" style={{padding:24}}>
            <span className="badge" style={{background:"#4FC18920",color:"#4FC189"}}>{item.status}</span>
            <h1 className="title">{item.title}</h1>
            <p className="muted"><MapPin size={16}/> {item.address}</p>
            <div className="grid-cards" style={{marginTop:20}}>
              {[[CircleDollarSign,`${item.price} DH / mois`],[MapPin,item.address],[CalendarDays,item.availability],[House,item.surface]].map(([Icon,value])=>
                <div className="card" style={{padding:16,borderRadius:20}} key={value}>
                  <Icon size={18} color="#2B6AB0"/> <strong>{value}</strong>
                </div>
              )}
            </div>
            
            <h3>Description</h3>
            <p className="muted">{item.description}</p>
            
            <h3>Équipements</h3>
            <div style={{display:"flex",flexWrap:"wrap",gap:10, marginBottom: 24}}>
              {item.amenities.map(f=><span key={f} className="badge" style={{background:"#F8FAFC",border:"1px solid #E2E8F0"}}>{f}</span>)}
            </div>

            {item.lat && item.lng && (
              <>
                <h3 style={{ marginTop: 24 }}>Localisation</h3>
                <MapView lat={item.lat} lng={item.lng} title={item.title} />
              </>
            )}
          </div>
        </div>
        <aside style={{display:"grid",gap:20,alignSelf:"start"}}>
          <OwnerCard owner={owner}/>
          <div className="card" style={{padding:22}}>
            <h3>Contacter le propriétaire</h3>
            <p className="muted">Discute directement avec le propriétaire dans l’application.</p>
            <Link to={`/chat?ownerId=${owner.id}&announcementId=${item.id}`} className="btn" style={{width:"100%"}}>
              <MessageCircle size={18}/> Ouvrir le chat
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
