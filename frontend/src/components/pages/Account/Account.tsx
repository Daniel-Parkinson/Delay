import "./Account.scss";
import { Outlet } from "react-router";
import AccountNav from "./AccountNav/AccountNav";

function Account() {
  return (
    <>
      <AccountNav></AccountNav>
      <Outlet />
    </>
  )
}

export default Account;
