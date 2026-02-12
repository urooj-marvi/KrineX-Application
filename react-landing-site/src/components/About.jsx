import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Krinix</h2>
        <p className="section-subtitle">Your trusted lithium battery partner</p>
        
        <div className="about-grid">
          <div className="about-card">
            <div className="card-icon">🔋</div>
            <h3>Premium Quality</h3>
            <p>Top-tier lithium batteries from leading global manufacturers</p>
          </div>
          
          <div className="about-card">
            <div className="card-icon">⚡</div>
            <h3>High Performance</h3>
            <p>Long-lasting power solutions for all your energy needs</p>
          </div>
          
          <div className="about-card">
            <div className="card-icon">🌍</div>
            <h3>Nationwide Network</h3>
            <p>Factory managers, shopkeepers, installers, and direct consumers</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
