import "./AccountNav.scss";
import { NavLink, useNavigate } from "react-router";

function AccountNav() {
  const navigate = useNavigate();

  function signOut() {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  }

  return (
  <>
    <nav className="account-nav">
      <NavLink className="nav-link" to="orders">Orders</NavLink>
      <NavLink className="nav-link" to="watched">Watched</NavLink>
      <NavLink className="nav-link" to="selling">Selling</NavLink>
      <NavLink className="nav-link" to="details">Details</NavLink>
      <NavLink className="nav-link" to="basket">Basket</NavLink>
      <div onClick={signOut} className="nav-link sign-out">Sign Out</div>
    </nav>
  </>
  )
}

export default AccountNav;