import { TEAM_MEMBERS } from '../../data/team';
import TeamCard from '../../components/TeamCard/TeamCard';
import './About.css';

export default function About() {
  return (
    <section id="nosotros" className="section-about section-padding">
      <div className="container">
        <h2 className="section-title">Quienes Somos</h2>
        <h3 className="section-subtitle">EQUIPO COFUNDER</h3>
        <p className="about-description">
          Somos un equipo dedicado a lograr la excelencia en cada proyecto y afianzar la confianza de tu empresa en nosotros
        </p>
        <div className="team-grid">
          {TEAM_MEMBERS.map(member => (
            <TeamCard key={member.id} member={member} />
          ))}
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
