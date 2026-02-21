import React, { useState } from "react";
import logo from "./Images/Logo (10).png";
import "./App.css";

import president from "./Images/President.png";
import jointSecretary from "./Images/Joint secretary.png";
import generalSecretary from "./Images/General secretary.png";
import treasurer from "./Images/Treasure.png";
import vicePresident from "./Images/Vice President.png";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="logo-container">
          <img src={logo} alt="Colony Logo" className="logo-img" />
          <div className="logo-text">Asbestos Hills Colony</div>
        </div>

        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#">Home</a>
          <a href="#about">About Us</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* ===== About Section ===== */}
      {/* <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="/Asset/IMG-20250210-WA0018.jpg"
            alt="Asbestos Hills Colony"
          />
        </div>

        <div className="about-content">
          <h1>About Asbestos Hills Colony</h1>
          <p>
            Asbestos Hills Colony is a peaceful and well-planned residential
            community located in Hyderabad. Known for its greenery, safety,
            and friendly neighborhood.
          </p>
          <p>
            The Residents Welfare Association (RWA) actively manages
            maintenance, security, water supply, and community activities.
          </p>
        </div>
      </section> */}

      {/* ===== Leaders Section ===== */}
      <section className="leaders-section">
        <h2>Our Leaders</h2>

        <div className="leaders-grid">
          <div className="leader-card">
            <img src={president} alt="President" />
            <h3>Mr.M.Naresh</h3>
            <p>President</p>
          </div>

          <div className="leader-card">
            <img src={vicePresident} alt="Vice President" />
            <h3>Mr.A.Narsimhulu</h3>
            <p>Vice President</p>
          </div>

          <div className="leader-card">
            <img src={generalSecretary} alt="General Secretary" />
            <h3>Mr.Mahmood Hussain</h3>
            <p>General Secretary</p>
          </div>

          <div className="leader-card">
            <img src={jointSecretary} alt="Joint Secretary" />
            <h3>Mrs. MA Rafeeq</h3>
            <p>Joint Secretary</p>
          </div>

          <div className="leader-card">
            <img src={treasurer} alt="Treasurer" />
            <h3>Mrs.T Pushpa</h3>
            <p>Treasurer</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 Asbestos Hills Colony, Hyderabad</p>
        <p>Managed by Residents Welfare Association</p>
      </footer>
    </>
  );
}

export default App;