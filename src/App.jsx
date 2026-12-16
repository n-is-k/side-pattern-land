import React, { useState, useRef, useEffect } from "react";
import "./App.css";
// import logo from "./images/side-pattern2027.png";
import logo from "./images/logo2027.png";

const App = () => {
  useEffect(() => {
    const splashPage = document.querySelector(".splash-page");
    if (splashPage) {
      splashPage.addEventListener("animationend", () => {
        splashPage.classList.add("fade-out");
      });
    }
  }, []);

  const [isLoading, setIsLoading] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const formRef = useRef(null);

  const scriptUrl =
    "https://script.google.com/macros/s/AKfycbyI6H3FqH9F2yXSAwi1LQV2lHDoYdTzzF-jdMCQPvxi82YUYDPPeHMv2p8fBtzkqfVc/exec";

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    fetch(scriptUrl, {
      method: "POST",
      body: new FormData(formRef.current),
    })
      .then((response) => {
        setIsLoading(false);
        setFormSubmitted(true);
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="app">
      <div
        style={{
          backgroundColor: "black",
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          src={logo}
          alt="Logo"
          style={{
            height: "200px",
            maxHeight: "80vh",
            maxWidth: "90vw",
            width: "auto",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  );
};

export default App;
