import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { useStore } from "../controllers/StoreContext";

export default function Header() {
  const [open, setOpen] = useState(false);
  const s = useStore();
  const icon = (name) => `/assets/figma/contact/${name}`;
  return (
    <header className="header">
      <NavLink to="/" className="brand">
        <img src="/assets/logo.png" alt="Furniro" />
      </NavLink>
      <button
        className="menu-btn"
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav open" : "nav"} onClick={() => setOpen(false)}>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="header-actions">
        <button><img src={icon("imgMdiAccountAlertOutline.svg")} /></button>
        <button><img src={icon("imgAkarIconsSearch.svg")} /></button>
        <NavLink to="/wishlist"><img src={icon("imgAkarIconsHeart.svg")} />{s.wishlist.length > 0 && <i>{s.wishlist.length}</i>}</NavLink>
        <button onClick={() => s.setDrawer(true)}><img src={icon("imgAntDesignShoppingCartOutlined.svg")} />{s.cart.length > 0 && <i>{s.cart.reduce((n,x)=>n+x.qty,0)}</i>}</button>
      </div>
    </header>
  );
}
