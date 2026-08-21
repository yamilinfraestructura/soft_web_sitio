import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const EMAILJS_SERVICE_ID = 'service_yzr7sqf';
const EMAILJS_TEMPLATE_ID = 'template_qpt3yig';
const EMAILJS_PUBLIC_KEY = 'wZqWKOE6dAJUkpGFA';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('sending');

    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus('success');
        formRef.current?.reset();
      })
      .catch(() => {
        setStatus('error');
      });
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
            <p><strong>Ubicación:</strong> San Juan, Argentina</p>
          </div>
        </div>

        <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="from_name">Nombre</label>
            <input
              type="text"
              id="from_name"
              name="from_name"
              placeholder="Tu nombre"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reply_to">Email</label>
            <input
              type="email"
              id="reply_to"
              name="reply_to"
              placeholder="tu@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">
              Teléfono <span className="form-optional">(opcional)</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="+54 11 XXXX-XXXX"
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Mensaje</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="¿En qué podemos ayudarte?"
              required
              style={{ resize: 'none' }}
            />
          </div>

          <button
            type="submit"
            className="btn-secondary"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Enviando...' : 'Enviar Mensaje'}
          </button>

          {status === 'success' && (
            <p className="form-feedback form-feedback--success">
              ✓ Mensaje enviado correctamente. ¡Nos ponemos en contacto pronto!
            </p>
          )}
          {status === 'error' && (
            <p className="form-feedback form-feedback--error">
              ✗ Hubo un error al enviar. Intentá de nuevo o escribinos directamente.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
