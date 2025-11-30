import React, { useState, useEffect } from "react";

export default function ManageRiders() {
  const [riders, setRiders] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("");

  const getCompany = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr || userStr === "undefined" || userStr === "null") return null;
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  };
  const company = getCompany();

  const loadRiders = () => {
    if (!company || !company.id) return;
    fetch(`http://localhost:5000/api/riders/${company.id}`)
      .then(res => res.json())
      .then(data => setRiders(data));
  };

  useEffect(loadRiders, [company]);

  const addRider = () => {
    if (!company || !company.id) return;
    fetch("http://localhost:5000/api/riders/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company_id: company.id, name, phone, vehicle_no: vehicle })
    }).then(() => {
      setName("");
      setPhone("");
      setVehicle("");
      loadRiders();
    });
  };

  return (
    <div>
      <h2>Riders</h2>

      <input placeholder="Rider Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
      <input placeholder="Vehicle No." value={vehicle} onChange={e => setVehicle(e.target.value)} />
      <button onClick={addRider}>Add Rider</button>

      <h3>Existing Riders</h3>
      {riders.map(r => (
        <p key={r.id}>#{r.id} - {r.name} ({r.vehicle_no})</p>
      ))}
    </div>
  );
}
