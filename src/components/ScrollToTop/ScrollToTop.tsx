import { useScrollY } from '../../hooks/useScrollY';
import './ScrollToTop.css';

function ScrollToTop() {
  const scrollY = useScrollY();

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className={`scroll-to-top${scrollY > 500 ? ' scroll-to-top--visible' : ''}`}
      onClick={handleClick}
      aria-label="Volver arriba"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
}

export default ScrollToTop;
