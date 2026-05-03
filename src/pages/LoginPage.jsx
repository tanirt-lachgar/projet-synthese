import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Veuillez remplir tous les champs");
      return;
    }

    const user = loginUser(email, password);
    if (user) {
      const from = location.state?.from?.pathname;
      if (from) {
        navigate(from, { replace: true });
      } else {
        if (user.role === 'admin') navigate('/admin', { replace: true });
        else if (user.role === 'student') navigate('/student/dashboard', { replace: true });
        else if (user.role === 'proprietor') navigate('/proprietaire/dashboard', { replace: true });
        else navigate('/', { replace: true });
      }
    } else {
      setError("Email ou mot de passe incorrect");
    }
  };

  return (
    <section className="container" style={{display:"flex",justifyContent:"center",paddingTop:48,paddingBottom:48}}>
      <div className="card" style={{width:"100%",maxWidth:520,padding:24}}>
        <p className="kicker">Authentification</p>
        <h1 className="title">Connexion</h1>
        
        {error && <div style={{ color: "#EF4444", background: "#FEE2E2", padding: "10px", borderRadius: "4px", marginTop: "16px", fontSize: "14px" }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{marginTop:24,display:"grid",gap:16}}>
          <input 
            className="input" 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            className="input" 
            type="password" 
            placeholder="Mot de passe" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="btn">Se connecter</button>
        </form>

        <div style={{ marginTop: 24, padding: 16, background: "#F3F4F6", borderRadius: 8, fontSize: 13, color: "#4B5563" }}>
          <strong>Demo Credentials:</strong><br/>
          Admin: admin@eyounstay.com / admin123<br/>
          Student: student@eyounstay.com / student123<br/>
          Propriétaire: proprietor@eyounstay.com / owner123
        </div>

        <p className="muted" style={{ marginTop: 16 }}>
          Pas encore de compte ? <Link to="/inscription" style={{color:"#2B6AB0"}}>Créer un compte</Link>
        </p>
      </div>
    </section>
  );
}
