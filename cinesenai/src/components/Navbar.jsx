import { Link, useLocation, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";
import { useToast } from "../context/ToastContext";

export const Navbar = () => {
  //uselocation -> Te dá o link atual
  const location = useLocation();
  const isActive = (path) => (location.pathname === path ? "active" : "");
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const sair = () => {
    logout();
    showToast("Até logo!");
    navigate("/login");
  };

  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <a href="/" className="navbar-logo">
          <svg
            className="navbar-logo-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
          </svg>
          <span className="navbar-logo-text">
            Cine<span>Senai</span>
          </span>
        </a>

        <div className="navbar-links">
          <Link to="/" className={`nav-link  ${isActive("/")}`}>
            Catálogo
          </Link>
          <Link to="/sessoes" className={`nav-link  ${isActive("/sessoes")} `}>
            Sessões
          </Link>
          {user && (
            <NavLink to="/minhas-reservas" className="nav-link">
              Minhas Reservas
            </NavLink>
          )}
          {user && user.cargo === "ADMIN" && (
            <NavLink to="/admin" className="nav-link">
              Painel Admin
            </NavLink>
          )}
        </div>

        <div className="navbar-auth">
          {user ? (
            <div className="navbar-user-info">
              <div className="navbar-user-badge">
                <span className="navbar-user-name">{user.nome}</span>
                <span className="navbar-user-role">{user.cargo}</span>
              </div>
              <button onClick={sair} className="navbar-logout-btn">
                Sair
              </button>
            </div>
          ) : (
            <Link to="/login" className="navbar-login-btn">
              Entrar
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};
