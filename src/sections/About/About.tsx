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
      </div>
    </section>
  );
}
