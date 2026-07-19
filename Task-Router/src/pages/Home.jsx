function Home() {
  return (
    <div className="container">
      <div className="hero">
        <h1>📚 Library Dashboard</h1>
        <p>Explore books, authors and React Router features.</p>
      </div>

      <div className="cards">
        <div className="card">
          <h2>📖 Books</h2>
          <h1>2</h1>
          <p>Available books</p>
        </div>

        <div className="card">
          <h2>✍ Authors</h2>
          <h1>2</h1>
          <p>Registered authors</p>
        </div>

        <div className="card">
          <h2>⚡ Features</h2>
          <h1>4</h1>
          <p>React Router Features</p>
        </div>
      </div>
    </div>
  );
}

export default Home;