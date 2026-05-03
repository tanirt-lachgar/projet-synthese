import React from "react";
import { NavLink } from "react-router-dom";
import { Home,Search,Heart,User } from "lucide-react";
const items=[{label:"Accueil",path:"/",icon:Home},{label:"Chercher",path:"/annonces",icon:Search},{label:"Colocation",path:"/colocation",icon:Heart},{label:"Compte",path:"/student/dashboard",icon:User}];
export default function MobileBottomBar(){return <div style={{position:"sticky",bottom:12,zIndex:15,maxWidth:420,margin:"24px auto 0",display:"flex",justifyContent:"space-between",gap:12,background:"white",border:"1px solid #E5E7EB",borderRadius:28,padding:"12px 16px"}}>{items.map((item)=>{const Icon=item.icon;return <NavLink key={item.path} to={item.path} style={({isActive})=>({display:"flex",flexDirection:"column",alignItems:"center",gap:4,color:isActive?"#2B6AB0":"#6B7280",fontSize:12,fontWeight:700,flex:1})}><Icon size={18}/><span>{item.label}</span></NavLink>})}</div>}
