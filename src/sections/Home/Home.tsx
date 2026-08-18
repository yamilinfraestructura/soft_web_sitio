import './Home.css';

export default function Home() {
  return (
    <section id="inicio" className="section-home">
      <div className="container home-content">
        <h1 className="home-title fade-slide-up" style={{ animationDelay: '0s' }}>
          Tecnología para hacer crecer tu empresa
        </h1>
        <p className="home-subtitle fade-slide-up" style={{ animationDelay: '0.2s' }}>
          Desarrollo de software, consultoría y sistemas a medida que impulsan tus procesos.
        </p>
        <div className="home-ctas fade-slide-up" style={{ animationDelay: '0.4s' }}>
          <a href="#servicios" className="btn-primary">Ver servicios</a>
          <a href="#contacto" className="btn-secondary">Contactarnos</a>
        </div>
      </div>
    </section>
  );
}
