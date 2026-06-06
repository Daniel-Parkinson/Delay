import "./HeaderLogin.scss";
import { GoogleLogin } from "@react-oauth/google"
import { useMutation, useQuery } from "@apollo/client/react";
import { Link } from "react-router";
import { ADD_USER, GET_USER } from "./HeaderLogin.graph";


function HeaderLogin() {
  const [addUser] = useMutation(ADD_USER, {
    refetchQueries: "all"
  });

  const user = useQuery(GET_USER);

  if (user.loading) return null;

  // If we can't retrieve the user
  if (user.error || user.data.me === null) return (
    <div className="login-container">
      <span>Sign in</span>
      <GoogleLogin
        text="signin"
        type="icon"
        shape="circle"
        onSuccess={credentialResponse => {
          localStorage.setItem("token", credentialResponse.credential!)
          addUser();
        }}
        onError={() => {
          console.log("Login Failed");
        }}
      />
    
    
    </div>

  )

  return (
    <Link className="account-link" to="/account/details">
      <div className="logged-in">
          <span>{user.data.me.forename}</span>
          <svg className="profile-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#b7b7b7" fillRule="evenodd" d="M12 20a7.97 7.97 0 0 1-5.002-1.756l.002.001v-.683c0-1.794 1.492-3.25 3.333-3.25h3.334c1.84 0 3.333 1.456 3.333 3.25v.683A7.97 7.97 0 0 1 12 20M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10c0 5.5-4.44 9.963-9.932 10h-.138C6.438 21.962 2 17.5 2 12m10-5c-1.84 0-3.333 1.455-3.333 3.25S10.159 13.5 12 13.5c1.84 0 3.333-1.455 3.333-3.25S13.841 7 12 7" clipRule="evenodd"/></svg>
      </div>
    </Link>
  )
}

export default HeaderLogin;
