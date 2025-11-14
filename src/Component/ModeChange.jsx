import React, { useEffect, useState } from "react";
import "./ModeChange.css";
import profile from "../assets/Profile.png";
import Footer from "./Footer";

const ModeChange = () => {
  const [state, setstate] = useState("lightMode");

  useEffect(() => {
    document.querySelector("body").className = state;
  }, [state]);

  const change = () => {
    if (state === "lightMode") {
      setstate("darkMode");
    } else {
      setstate("lightMode");
    }
  };
  return (
    <div>
    
      <div className="nav">
        <h1>Mengal</h1>
        <ul>
          <li>HOME</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
          <li>LOGIN</li>
        </ul>
        <button onClick={change} className="changebtn">
          {state === "lightMode" ? <h1>lightMode</h1> : <h1>DarkMode</h1>}
        </button>
      </div>

      <div className="herosection">
        <div className="section">
          <h1>Coding with Mengal</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate
            non fuga aspernatur. Facilis neque alias perferendis odit molestias
            adipisci similique! Placeat reiciendis maiores quas maxime ratione
            perspiciatis excepturi dolore est. non fuga aspernatur. Facilis neque alias perferendis odit molestias
            adipisci similique! Placeat reiciendis maiores quas maxime ratione
          </p>
          <button className="seebtn">see more</button>
        </div>

        <div className="image">
          <img src={profile} alt="image" />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ModeChange;
