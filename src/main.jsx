import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const cards = [
  { image: 'جوجوتسو كايسن', name: 'يحيى', color: '#A478FF' },
  { image: 'ناروتو شيبودن', name: 'حسين', color: '#FF902B' },
  { image: 'هجوم العمالقة', name: 'مهند', color: '#704522' },
  { image: 'هنتر', name: 'علي', color: '#43C86A' },
];

function App() {
  return (
    <main className="opening">
      {cards.map(({ image, name, color }) => (
        <section className="opening-card" key={image}>
          <h2 className="opening-name" style={{ color }}>{name}</h2>
          <img src={'/images/' + encodeURIComponent(image + '.png')} alt={image} />
        </section>
      ))}
    </main>
  );
}
createRoot(document.getElementById('root')).render(<App />);
