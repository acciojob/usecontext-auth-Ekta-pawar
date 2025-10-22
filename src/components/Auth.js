import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

const Auth = () => {
  const { isAuthenticated, toggleAuth } = useContext(AuthContext);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
        <p>
        {isAuthenticated
          ? " You are now authenticated,you can proceed"
          : " you are not authenticated"}
      </p>
      <label>
        <input
          type="checkbox"
          checked={isAuthenticated}
          onChange={toggleAuth}
        />
        I'm not a robot
      </label>

    
    </div>
  );
};

export default Auth;
