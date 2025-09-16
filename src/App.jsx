import { useEffect, useState } from "react";
import "./App.css";
import Crypto from "./pages/Crypto/Crypto";
import Login from "./pages/Login/Login";

function App() {
  const [login, setLogin] = useState(false);
  useEffect(() => {
    const loggedIn = localStorage.getItem("login");
    if (loggedIn === "true") {
      setLogin(true);
    }
  }, []);

  return (
    <>
      <div className="app.cont">
        {login ? <Crypto setLogin={setLogin} /> : <Login setLogin={setLogin} />}
      </div>
    </>
  );
}

export default App;
