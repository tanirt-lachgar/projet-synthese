import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo.jsx";
import { navItems } from "../data/mockData.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function Navbar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/connexion');
  };

  const getDashboardPath = () => {
    if (!user) return '/';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'student') return '/student/dashboard';
    if (user.role === 'proprietor') return '/proprietaire/dashboard';
    return '/';
  };

  return (
    <header style={{position:"sticky",top:0,zIndex:20,background:"rgba(255,255,255,.92)",borderBottom:"1px solid #E5E7EB"}}>
      <div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:12,paddingBottom:12,gap:20}}>
        <Link to="/" style={{color:"inherit"}}><Logo/></Link>
        <nav className="desktop-nav" style={{alignItems:"center",gap:18,flexWrap:"wrap", display:"flex"}}>
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} style={({isActive}) => ({color:isActive?"#2B6AB0":"#24303A",fontWeight:700,fontSize:14})}>{item.label}</NavLink>
          ))}
          
          {user ? (
            <>
              <span style={{ color: "#6B7280", fontSize: 14, fontWeight: 500, marginLeft: 16 }}>
                {user.email.split('@')[0]}
              </span>
              <NavLink to={getDashboardPath()} style={({isActive}) => ({color:isActive?"#2B6AB0":"#24303A",fontWeight:800,fontSize:14})}>
                Dashboard
              </NavLink>
              <button onClick={handleLogout} className="btn" style={{ background: "#EF4444", border: "none", cursor: "pointer", marginLeft: 8 }}>Déconnexion</button>
            </>
          ) : (
            <>
              <NavLink to="/connexion" style={({isActive}) => ({color:isActive?"#2B6AB0":"#24303A",fontWeight:800,fontSize:14})}>Connexion</NavLink>
              <Link to="/inscription" className="btn">Inscription</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
