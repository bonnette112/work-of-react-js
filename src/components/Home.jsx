import leafImage from './nnn.jpg';

function Home() {
  return (
    <main className="home">
      <div className="cards-container">
        <div className="info-card">
          <div className="card-icon">👤👤👤</div>
          <h2>Nuber of Users</h2>
          <p>
          
          1,23421
          </p>
        </div>

        <div className="info-card">
          <div className="card-icon">
            <img src={leafImage} alt="Green Project" style={{ width: '40px', height: '40px' }} />
          </div>
          <h2>Number of Image</h2>
          <p>
           12345
           
          </p>
        </div>

        <div className="info-card">
          <div className="card-icon">👍👍</div>
          <h2>Community</h2>
          <p>
            Join a network of students and professionals dedicated to 
            making a positive global impact.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Home;
