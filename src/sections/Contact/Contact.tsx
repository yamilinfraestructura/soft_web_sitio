import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Mensaje enviado (simulación)');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contacto" className="section-contact section-padding">
      <video className="contact-video-bg" autoPlay loop muted playsInline>
        <source src="/video01.mp4" type="video/mp4" />
      </video>
      <div className="contact-overlay"></div>
      <div className="container contact-container">
        <div className="contact-info">
          <h2 className="contact-title">Contactanos</h2>
          <p className="contact-desc">
            Estamos listos para impulsar el crecimiento de tu empresa. Dejanos tu mensaje y te contactaremos a la brevedad.
          </p>
          <div className="contact-details">
            <p><strong>Email:</strong> info@softech.com</p>
            <p><strong>Teléfono:</strong> +54 11 1234-5678</p>
            <p><strong>Ubicación:</strong> Buenos Aires, Argentina</p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Nombre</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Mensaje</label>
            <textarea 
              id="message" 
              name="message" 
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required 
            />
          </div>
          <button type="submit" className="btn-secondary">Enviar Mensaje</button>
        </form>
      </div>
    </section>
  );
}
