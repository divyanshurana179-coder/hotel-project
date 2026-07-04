import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [hotels, setHotels] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://demohotelsapi.pythonanywhere.com/hotels/")
      .then((res) => res.json())
      .then((data) => {
        setHotels(data.data);
setLoading(false);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h1 className="title">🏨 Hotel Explorer</h1>
      {loading && <h2>Loading Hotels...</h2>}
      <input
  type="text"
  placeholder="Search hotel by name..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "16px",
  }}
/>

      <div className="hotel-grid">
        {hotels
  .filter((hotel) =>
    hotel.name.toLowerCase().includes(search.toLowerCase())
  )
  .map((hotel) => (
          <div className="hotel-card" key={hotel.id}>
            <img src={hotel.thumbnail} alt={hotel.name} />

            <div className="hotel-info">
              <h2>{hotel.name}</h2>

              <p>📍 {hotel.location}</p>

              <p>⭐ {hotel.rating}</p>

              <p>💰 ₹ {hotel.price}</p>
            </div>
          </div>
        ))}
      </div>
      <footer
  style={{
    textAlign: "center",
    marginTop: "30px",
    padding: "20px",
    color: "#666",
  }}
>
  Hotel Explorer © 2026
</footer>
    </div>
  );
}

export default App;