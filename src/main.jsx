import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const questionValues = [100, 100, 100, 300, 300, 500];
// Each anime has six independent question slots, including repeated values.
const questionBank = {};

const cards = [
  { image: 'جوجوتسو كايسن', name: 'يحيى', color: '#A478FF', posterOffset: -17 },
  { image: 'ناروتو شيبودن', name: 'حسين', color: '#FF902B', posterOffset: -9 },
  { image: 'هنتر', name: 'علي', color: '#43C86A', posterOffset: -10 },
  { image: 'هجوم العمالقة', name: 'مهند', color: '#704522', posterOffset: -3 },
];

function randomCurtainDelays(count) {
  const order = Array.from({ length: count }, (_, index) => index);
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const delays = Array(count).fill(0);
  order.forEach((index, rank) => { delays[index] = rank * 500; });
  return delays;
}

function Poster({ image, name, color, posterOffset = 0, closed, delay, nameDelay, onOpenQuestion }) {
  const [ratio, setRatio] = useState(4 / 9);
  const [score, setScore] = useState('0');
  return (
    <section className="opening-card" style={{ '--theme-color': color, '--poster-offset': `${posterOffset}px`, '--poster-ratio': ratio, '--curtain-delay': `${delay}ms`, '--name-delay': `${nameDelay}ms` }}>
      <div className="player-identity">
        <h2 className="opening-name" style={{ color }}>{name}</h2>
        <img className="player-avatar" style={name === 'حسين' ? { objectPosition: 'calc(50% + 0.5px) calc(25% + 5px)' } : undefined} src={'/images/' + encodeURIComponent(name + '.png')} alt={name} />
        <input className="player-score" type="text" inputMode="numeric"
          aria-label={'نقاط ' + name} value={score} disabled={!closed}
          onFocus={e => e.currentTarget.select()}
          onChange={e => { if (/^-?\d*$/.test(e.target.value)) setScore(e.target.value); }}
          onBlur={() => setScore(value => value === '' || value === '-' ? '0' : String(Number(value)))}
          onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }} />
      </div>
      <div className="poster-slot">
        <div className="poster">
          <img className="poster-preview" src={'/images/' + encodeURIComponent(image + '.png')} alt="" aria-hidden="true" />
          <img className="poster-reveal" src={'/images/' + encodeURIComponent(image + '.png')} alt={image}
            onLoad={e => {
              const { naturalWidth, naturalHeight } = e.currentTarget;
              if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight);
            }} />
          <div className={'curtain' + (closed ? ' curtain--closed' : '')} aria-hidden="true" />
          <div className="question-grid">
            {questionValues.map((points, index) => (
              <button key={index} className="question-tile" type="button" disabled={!closed}
                aria-label={image + ' - سؤال ' + (index + 1) + ' - ' + points + ' نقطة'}
                onClick={() => onOpenQuestion({ image, name, color, points, index })}>
                {points}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function QuestionScreen({ question, onClose }) {
  const text = questionBank[question.image]?.[question.index];
  return (
    <section className="question-screen" role="dialog" aria-modal="true" aria-labelledby="question-heading"
      style={{ '--theme-color': question.color }}
      onKeyDown={e => { if (e.key === 'Escape') onClose(); }}>
      <button className="question-back" type="button" autoFocus onClick={onClose}>العودة</button>
      <header className="question-header">
        <h1 id="question-heading">{question.image}</h1>
        <span className="question-value">{question.points} نقطة</span>
      </header>
      <div className="question-content">
        <span className="question-index">السؤال {question.index + 1}</span>
        <p>{text || 'لم يُضف نص السؤال بعد'}</p>
      </div>
    </section>
  );
}

function App() {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [{ closed, delays, nameDelays }, setCurtains] = useState({
    closed: false,
    delays: Array(cards.length).fill(0),
    nameDelays: Array(cards.length).fill(0),
  });
  function toggleCurtains() {
    const next = !closed;
    setCurtains({
      closed: next,
      delays: next ? randomCurtainDelays(cards.length) : Array(cards.length).fill(0),
      nameDelays: next ? randomCurtainDelays(cards.length) : Array(cards.length).fill(0),
    });
  }
  return (
    <>
      <button className="curtain-toggle" type="button" hidden={!!activeQuestion} aria-pressed={closed}
        onClick={toggleCurtains}>
        {closed ? 'رفع الستائر' : 'إنزال الستائر'}
      </button>
      <main className="opening" style={{ visibility: activeQuestion ? 'hidden' : undefined, '--last-curtain-delay': `${Math.max(0, ...delays)}ms`, '--last-question-delay': `${Math.max(0, ...nameDelays)}ms` }}>
        {cards.map((card, index) => <Poster key={card.image} {...card} closed={closed} delay={delays[index]} nameDelay={nameDelays[index]} onOpenQuestion={setActiveQuestion} />)}
      </main>
      {activeQuestion && <QuestionScreen question={activeQuestion} onClose={() => setActiveQuestion(null)} />}
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
