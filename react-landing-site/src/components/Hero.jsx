import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Power Your Future with Krinix
        </h1>
        <p className="hero-subtitle">
          Premium lithium batteries from trusted manufacturers worldwide
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Browse Batteries</button>
          <button className="btn-secondary">Learn More</button>
        </div>
      </div>
      <div className="hero-decoration">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>
    </section>
  );
};

export default Hero;
