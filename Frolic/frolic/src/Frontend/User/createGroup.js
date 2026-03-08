import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/home.css";

function CreateGroup() {
  const [groupName, setGroupName] = useState("");
  const [eventName, setEventName] = useState({eventName: ""});
  const navigate = useNavigate();

  // Read event name from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const event = params.get("event");

    if (event) {
      setEventName(event);
    } else {
      setEventName("Unknown Event");
    }
  }, []);

  // Add participant button click
  const handleAddParticipant = () => {
    if (!groupName) {
      alert("Please enter Group Name first!");
      return;
    }

    const url = `/addparticipant?event=${encodeURIComponent(
      eventName
    )}&group=${encodeURIComponent(groupName)}`;

    navigate(url);
  };

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="container text-center">
          <h1 className="page-title">Create Group</h1>
          <p className="page-subtitle">
            Fill the details below to create your group
          </p>
        </div>
      </section>

      {/* Create Group Form */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-6">

            <div className="card shadow p-4">
              <form>

                {/* Group Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Group Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter group name"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    required
                  />
                </div>

                {/* Event Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Event Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={eventName}
                    readOnly
                  />
                </div>

                {/* Button */}
                <button
                  type="button"
                  onClick={handleAddParticipant}
                  className="btn btn-primary-custom btn-lg"
                >
                  <i className="bi bi-person-plus me-2"></i>
                  Create Group
                </button>

              </form>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default CreateGroup;