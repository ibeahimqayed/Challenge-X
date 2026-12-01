import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const cards = [
  { image: 'جوجوتسو كايسن', name: 'يحيى', color: '#A478FF' },
  { image: 'ناروتو شيبودن', name: 'حسين', color: '#FF902B' },
  { image: 'هنتر', name: 'علي', color: '#43C86A' },
  { image: 'هجوم العمالقة', name: 'مهند', color: '#704522' },
];

function Poster({ image, name, color, closed }) {
  const [ratio, setRatio] = useState(4 / 9);
  return (
    <section className="opening-card" style={{ '--theme-color': color }}>
      <h2 className="opening-name" style={{ color }}>{name}</h2>
      <div className="poster-slot">
        <div className="poster" style={{ '--poster-ratio': ratio }}>
          <img className="poster-preview" src={'/images/' + encodeURIComponent(image + '.png')} alt="" aria-hidden="true" />
          <img className="poster-reveal" src={'/images/' + encodeURIComponent(image + '.png')} alt={image}
            onLoad={e => {
              const { naturalWidth, naturalHeight } = e.currentTarget;
              if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight);
            }} />
          <div className={'curtain' + (closed ? ' curtain--closed' : '')} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function App() {
  const [closed, setClosed] = useState(false);
  return (
    <>
      <button className="curtain-toggle" type="button" aria-pressed={closed}
        onClick={() => setClosed(value => !value)}>
        {closed ? 'رفع الستائر' : 'إنزال الستائر'}
      </button>
      <main className="opening">
        {cards.map(card => <Poster key={card.image} {...card} closed={closed} />)}
      </main>
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
