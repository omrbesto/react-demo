import { useState } from "react";  

export const Loggedin = () => {

    const [loggedIn, setLoggedIn] = useState(false);

    const handleLogin = () => {
        setLoggedIn(true);
    }

    const handleLogout = () => {
        setLoggedIn(false);
    }


    return (
        <div>
            <button onClick={handleLogin}>Login </button>
            <button onClick={handleLogout}>Logout </button>
            <p>{loggedIn ? "User is logged in" : "User is logged out"}</p>
        </div>
    );
}