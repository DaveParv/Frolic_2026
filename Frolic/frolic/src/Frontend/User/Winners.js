import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../css/home.css";
import "../css/winners.css";

import codeFiesta from "../images/code_fiesta.jpg";
import roboRace from "../images/robo_race.jpg";
import poster from "../images/poster_presentation.jpg";
import dance from "../images/dance_battle.jpg";
import Navbar from "./Navbar";

function Winners() {

  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch("");
    console.log("Search performed");
  };

  return (
    <>
    {/* <Navbar/> */}
      {/* Header */}
      <section className="page-header">
        <div className="container text-center">
          <h1 className="page-title text-primary">Event Winners</h1>
          <p className="page-subtitle">Top performers of Frolic 2025</p>
        </div>
      </section>

      {/* Winners Section */}
      <section className="container my-5">

        {/* Code Fiesta */}
        <h4 className="section-title mb-3">
          Code Fiesta – Computer Engineering
        </h4>

        <div className="row g-4 mb-5">

          <WinnerCard
            image={codeFiesta}
            event="Code Fiesta"
            place="1st Place"
            badge="🥇 Winner"
            badgeClass="first"
          />

          <WinnerCard
            image={codeFiesta}
            event="Code Fiesta"
            place="2nd Place"
            badge="🥈 Runner-up"
            badgeClass="second"
          />

          <WinnerCard
            image={codeFiesta}
            event="Code Fiesta"
            place="3rd Place"
            badge="🥉 Third"
            badgeClass="third"
          />

        </div>

        {/* Robo Race */}
        <h4 className="section-title mb-3">
          Robo Race – Mechanical Engineering
        </h4>

        <div className="row g-4 mb-5">

          <WinnerCard image={roboRace} event="Robo Race" place="1st Place" badge="🥇 Winner" badgeClass="first" />
          <WinnerCard image={roboRace} event="Robo Race" place="2nd Place" badge="🥈 Runner-up" badgeClass="second" />
          <WinnerCard image={roboRace} event="Robo Race" place="3rd Place" badge="🥉 Third" badgeClass="third" />

        </div>

        {/* Poster Presentation */}
        <h4 className="section-title mb-3">
          Poster Presentation – Electrical Engineering
        </h4>

        <div className="row g-4 mb-5">

          <WinnerCard image={poster} event="Poster Presentation" place="1st Place" badge="🥇 Winner" badgeClass="first" />
          <WinnerCard image={poster} event="Poster Presentation" place="2nd Place" badge="🥈 Runner-up" badgeClass="second" />
          <WinnerCard image={poster} event="Poster Presentation" place="3rd Place" badge="🥉 Third" badgeClass="third" />

        </div>

        {/* Dance Battle */}
        <h4 className="section-title mb-3">
          Dance Battle – Cultural
        </h4>

        <div className="row g-4">

          <WinnerCard image={dance} event="Dance Battle" place="1st Place" badge="🥇 Winner" badgeClass="first" />
          <WinnerCard image={dance} event="Dance Battle" place="2nd Place" badge="🥈 Runner-up" badgeClass="second" />
          <WinnerCard image={dance} event="Dance Battle" place="3rd Place" badge="🥉 Third" badgeClass="third" />

        </div>

      </section>
    </>
  );
}

function WinnerCard({ image, event, place, badge, badgeClass }) {
  return (
    <div className="col-lg-4 col-md-6">
      <div className="card winner-card">

        <img src={image} className="card-img-top" alt={event} />

        <div className="card-body text-center">

          <h5 className="fw-bold">{event}</h5>

          <p className="text-muted">{place}</p>

          <span className={`badge winner-badge ${badgeClass}`}>
            {badge}
          </span>

        </div>

      </div>
    </div>
  );
}

export default Winners;