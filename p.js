import React from "react";

function Home() {
  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "15px 40px",
          background: "#f8f8f8",
        }}
      >
        <h2>CraftVerse</h2>
        <div>
          <button>Login</button>
          <button style={{ marginLeft: "10px" }}>Sign Up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          padding: "60px",
          background: "#fff5e6",
        }}
      >
        <h1>100% Handmade Art & Craft Creations</h1>
        <p>
          Order custom handmade products or learn creative skills through our
          premium tutorials.
        </p>

        <button
          style={{
            padding: "12px 20px",
            margin: "10px",
            background: "#ff9800",
            color: "white",
            border: "none",
          }}
        >
          Request Custom Order
        </button>

        <button
          style={{
            padding: "12px 20px",
            margin: "10px",
          }}
        >
          Explore Tutorials
        </button>
      </section>

      {/* Services */}
      <section style={{ padding: "40px" }}>
        <h2 style={{ textAlign: "center" }}>Our Services</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px",
          }}
        >
          <div
            style={{
              width: "300px",
              padding: "20px",
              border: "1px solid #ddd",
            }}
          >
            <h3>🎨 Custom Handmade Orders</h3>
            <p>
              Submit your requirements and get unique handmade products crafted
              by our artisans.
            </p>
          </div>

          <div
            style={{
              width: "300px",
              padding: "20px",
              border: "1px solid #ddd",
            }}
          >
            <h3>📚 Premium Tutorials</h3>
            <p>
              Learn art and craft skills through structured courses designed for
              ages 5–20.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section
        style={{
          background: "#f5f5f5",
          padding: "40px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Popular Categories</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px",
          }}
        >
          <div>🎁 Handmade Gifts</div>
          <div>🖼️ Portraits</div>
          <div>🏠 Home Decor</div>
          <div>💌 Greeting Cards</div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          background: "#222",
          color: "white",
        }}
      >
        <p>© 2026 CraftVerse. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Home;