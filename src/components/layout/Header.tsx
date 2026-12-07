import { Link, NavLink } from "react-router";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/" className={styles.logo}>
          FitVal
        </Link>
        {/* end: si no, "/" coincide con todas las rutas y "Planes" saldría siempre activo */}
        <NavLink to="/" end>
          Planes
        </NavLink>
        <NavLink to="/classes">Clases</NavLink>
        <span className={styles.spacer} />
        <NavLink to="/login">Entrar</NavLink>
      </nav>
    </header>
  );
}
