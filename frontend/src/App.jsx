import { useEffect, useState } from "react";

function App() {
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4101/flights").then(res => res.json()).then(setFlights);
    fetch("http://localhost:4102/hotels").then(res => res.json()).then(setHotels);
    fetch("http://localhost:4103/users").then(res => res.json()).then(setUsers);
  }, []);

  return (
    <div>
      <h1>Travel Booking System</h1>

      <h2>Flights</h2>
      <ul>{flights.map(f => <li key={f.id}>{f.airline} - {f.route}</li>)}</ul>

      <h2>Hotels</h2>
      <ul>{hotels.map(h => <li key={h.id}>{h.name} - {h.city}</li>)}</ul>

      <h2>Users</h2>
      <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>
    </div>
  );
}

export default App;
