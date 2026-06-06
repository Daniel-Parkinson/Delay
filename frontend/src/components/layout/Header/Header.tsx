import { useState } from "react";
import HeaderLogin from "./HeaderLogin/HeaderLogin";
import "./Header.scss";
import { Link } from "react-router";
import { useNavigate } from "react-router";



function Header() {
  let navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  function submitSearch(e) {
    e.preventDefault();
    navigate("/search?term=" + searchTerm);
  }

  return (
    <header className="header">
      <Link className="account-link" to="/">
        <h1 className="header-logo">Delay</h1>
      </Link>
      <div className="search-bar-container">
        <form onSubmit={submitSearch}>
          <input onChange={e => setSearchTerm(e.target.value)} type="text" className="search-bar" placeholder="What are you looking for?"></input>
          <button type="submit">Search</button>
        </form>
      </div>

      <div className="header-right">
        {/* <Nav></Nav> */}
        <HeaderLogin />
      </div>
    </header>
  )
}

export default Header;
