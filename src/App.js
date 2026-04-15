import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching data");
        setLoading(false);
      });
  }, []);

  const filtered = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return (
      <main style={{ padding: "20px", textAlign: "center" }}>
        <p>🔄 Loading products...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ padding: "20px", textAlign: "center" }}>
        <p>{error}</p>
      </main>
    );
  }

  return (
    <main
      style={{ padding: "20px", fontFamily: "Arial", background: "#f5f5f5" }}
    >
      {/* Header */}
      <header style={{ marginBottom: "20px" }}>
        <h1>🛍️ Product Explorer</h1>
      </header>

      {/* Search Section */}
      <section style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
      </section>

      {/* Products Section */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {filtered.map((item) => (
          <article
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "12px",
              background: "#fff",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "contain",
              }}
            />
            <h2 style={{ fontSize: "16px" }}>{item.title}</h2>
            <p style={{ fontWeight: "bold" }}>${item.price}</p>
          </article>
        ))}
      </section>

      {/* Footer */}
      <footer style={{ marginTop: "30px", textAlign: "center" }}>
        <p>© 2026 Product Explorer</p>
      </footer>
    </main>
  );
}

export default App;
