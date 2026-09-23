import './About.css';

export default function About() {
  return (
    <section id="nosotros" className="section-about section-padding">
      <div className="container">
        <h2 className="section-title">Quienes Somos</h2>
        <h3 className="section-subtitle">NUESTRO EQUIPO</h3>
        
        <div className="about-content-wrapper">
          <p className="about-description-large">
            Somos un equipo descentralizado de colaboradores altamente cualificados, con experiencia tanto en Argentina como a nivel internacional.
          </p>
          <p className="about-description-secondary">
            Nos dedicamos a construir software de calidad, utilizando las últimas tecnologías y metodologías de trabajo potenciadas con <strong>inteligencia artificial</strong> para ofrecer productos multiplataforma, seguros y altamente escalables a nuestros clientes.
          </p>
        </div>

        <div className="clients-section">
          <h3 className="section-subtitle clients-subtitle">EMPRESAS QUE CONFÍAN EN NOSOTROS</h3>
          <div className="clients-grid">
            <div className="client-logo"><img src="/clientes/cliente1.png" alt="Cliente 1" /></div>
            <div className="client-logo"><img src="/clientes/cliente2.png" alt="Cliente 2" /></div>
            <div className="client-logo"><img src="/clientes/cliente3.png" alt="Cliente 3" /></div>
            <div className="client-logo"><img src="/clientes/cliente4.png" alt="Cliente 4" /></div>
            <div className="client-logo"><img src="/clientes/cliente5.png" alt="Cliente 5" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
