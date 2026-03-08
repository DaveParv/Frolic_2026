import React, { useEffect } from "react";
import codeFiesta from "../images/code_fiesta.jpg";
import roboRace from "../images/robo_race.jpg";
import posterPresentation from "../images/poster_presentation.jpg";
import danceBattle from "../images/dance_battle.jpg";
import "../css/events.css";
import Navbar from "./Navbar";
import { Link, Outlet, useOutlet } from "react-router-dom";
function Events() {

  useEffect(() => {
    const searchForm = document.querySelector(".search-form");
    const searchInput = document.querySelector(".search-input");

    if (searchForm) {
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        searchInput.value = "";
      });
    }
  }, []);

  const outlet = useOutlet();

  return (
    <>
      {outlet ? (
        outlet
      ) : (
        <>
          {/* <Navbar /> */}

          {/* Page Header */}
          <section className="page-header">
            <div className="container text-center">
              <h1 className="page-title">Events</h1>
              <p className="page-subtitle">
                Explore all technical & cultural events of Frolic 2025
              </p>
            </div>
          </section>


          {/* Events Cards */}
          <section className="container my-5">
            <div className="row g-4">

              <div className="row g-4">

                {/* Code Fiesta */}
                <div className="col-lg-3 col-md-6">
                  <div className="card event-card shadow-sm h-100">
                    <img src={codeFiesta} className="card-img-top" alt="Code Fiesta" />

                    <div className="card-body">
                      <div>
                        <h5 className="card-title fw-bold">Code Fiesta</h5>
                        <p className="text-muted">Computer Engineering</p>
                      </div>

                      <Link to="codefiesta" className="btn btn-primary-custom btn-sm w-100">
                        <i className="bi bi-eye me-1"></i> View Details
                      </Link>
                    </div>
                  </div>
                </div>


                {/* Robo Race */}
                <div className="col-lg-3 col-md-6">
                  <div className="card event-card shadow-sm h-100">
                    <img src={roboRace} className="card-img-top" alt="Robo Race" />

                    <div className="card-body">
                      <div>
                        <h5 className="card-title fw-bold">Robo Race</h5>
                        <p className="text-muted">Mechanical Engineering</p>
                      </div>

                      <Link to="roborace" className="btn btn-primary-custom btn-sm w-100">
                        <i className="bi bi-eye me-1"></i> View Details
                      </Link>
                    </div>
                  </div>
                </div>


                {/* Poster Presentation */}
                <div className="col-lg-3 col-md-6">
                  <div className="card event-card shadow-sm h-100">
                    <img src={posterPresentation} className="card-img-top" alt="Poster Presentation" />

                    <div className="card-body">
                      <div>
                        <h5 className="card-title fw-bold">Poster Presentation</h5>
                        <p className="text-muted">Electrical Engineering</p>
                      </div>

                      <Link to="posterpresentation" className="btn btn-primary-custom btn-sm w-100">
                        <i className="bi bi-eye me-1"></i> View Details
                      </Link>
                    </div>
                  </div>
                </div>


                {/* Dance Battle */}
                <div className="col-lg-3 col-md-6">
                  <div className="card event-card shadow-sm h-100">
                    <img src={danceBattle} className="card-img-top" alt="Dance Battle" />

                    <div className="card-body">
                      <div>
                        <h5 className="card-title fw-bold">Dance Battle</h5>
                        <p className="text-muted">Cultural</p>
                      </div>

                      <Link to="dancebattle" className="btn btn-primary-custom btn-sm w-100">
                        <i className="bi bi-eye me-1"></i> View Details
                      </Link>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </section>
        </>
      )}
    </>
  );
}

export default Events;