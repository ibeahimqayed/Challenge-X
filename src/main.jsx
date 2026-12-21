import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import twistAsset from './twist-asset.json';
import playerVideoAssets from './player-video-assets.json';
const hamyVoiceUrl = '/images/' + encodeURIComponent('هاميتس.mp3');
const moriVoiceUrl = '/images/' + encodeURIComponent('موري.MP3');

const questionValues = [100, 100, 100, 300, 300, 500];
// Each anime has six independent question slots, including repeated values.
const questionBank = {
  "جوجوتسو كايسن": [
    {
      "question": "ما التقنية التي استخدمها جوغو لتجاوز اللانهاية الخاصة بغوجو؟",
      "answer": "تضخيم المجال",
      "alternate": {
        "question": "4 لعنات من الدرجة الخاصة؟",
        "answer": "جوغو - ماهيتو - داغون - هانامي"
      }
    },
    {
      "question": "ما النسبة التي تعتمد عليها تقنية نانامي؟",
      "answer": "7:3"
    },
    {
      "question": "كم تستطيع ماي إنتاج رصاصة بواسطة قدرتها في اليوم؟",
      "answer": "رصاصة واحدة"
    },
    {
      "question": "كم عدد أرحام لوحات الموت الموجودة؟",
      "answer": "9"
    },
    {
      "question": "على كم إطار في الثانية تعتمد تقنية ناوبيتو زينين؟",
      "answer": "24 إطارًا في الثانية"
    },
    {
      "question": "في أي تاريخ أقام غيتو موكب الشياطين المئة؟",
      "answer": "24 ديسمبر 2017"
    }
  ],
  "ناروتو شيبودن": [
    {
      "question": "ما شكل علامة تقنية هيدان؟",
      "answer": "مثلث داخل دائرة"
    },
    {
      "question": "من آخر عضو انضم إلى منظمة الأكاتسكي قبل توبي؟",
      "answer": "هيدان"
    },
    {
      "question": "من أول طالب حصل على رتبة جونين؟",
      "answer": "نيجي هيوغا"
    },
    {
      "question": "ما اسم الكتاب الذي يسجل فيه أسماء الشينوبي المتمردين؟",
      "answer": "كتاب بينغو"
    },
    {
      "question": "إلى أي قرية كانت تنتمي كارين قبل انضمامها إلى أوروتشيمارو؟",
      "answer": "قرية العشب المخفية"
    },
    {
      "question": "كم عدد قوات تحالف الشينوبي في حرب النينجا الرابعة؟",
      "answer": "80 ألف مقاتل"
    }
  ],
  "هنتر": [
    {
      "question": "ماذا يحدث لكوب الماء عند اختبار المجسد؟",
      "answer": "ظهور شوائب في الماء"
    },
    {
      "question": "كم كان رقم شارة هيسوكا في اختبار الصيادين؟",
      "answer": "44"
    },
    {
      "question": "ما الكوكب الذي أسقطه العضو رقم 10 من العناكب على نمل الكاميرا؟",
      "answer": "المشتري"
    },
    {
      "question": "ما اسم قدرة نيفيربيتو المخصصة لإجراء العمليات الجراحية والعلاج؟",
      "answer": "دكتور بلايث"
    },
    {
      "question": "من عضو العناكب الذي ساعد في العثور على مزيل النين داخل غريد آيلاند؟",
      "answer": "كالوتو زولديك"
    },
    {
      "question": "ما المعلومات التي يحتاجها كرولو للتنبؤ بمستقبل شخص باستخدام قدرة نيون؟",
      "answer": "الاسم، تاريخ الميلاد، فصيلة الدم"
    }
  ],
  "هجوم العمالقة": [
    {
      "question": "ما الحاسة التي يتميز بها ميكي؟",
      "answer": "الشم"
    },
    {
      "question": "إلى من كان يتجه العملاق المبتسم قبل أن يغير إيرين مساره؟",
      "answer": "بيرتولت"
    },
    {
      "question": "من أصبح قائد فرقة الاستطلاع بعد هانجي؟",
      "answer": "أرمين أرليرت"
    },
    {
      "question": "ما قدرة العملاق الأنثى؟",
      "answer": "محاكاة قدرات العمالقة الآخرين عن طريق تناول أجزاء من أجسادهم"
    },
    {
      "question": "كيف ماتت أخت غريشا؟",
      "answer": "نهشتها كلاب أطلقها عليها ضابط مارلي"
    },
    {
      "question": "ما اسم الجندي المارلي الذي أصبح طباخًا في جزيرة باراديس؟",
      "answer": "نيكولو"
    }
  ]
};

// Alternate questions selected only when the switch is enabled.
const alternateQuestionBank = {
  "جوجوتسو كايسن": {
    "100": {
      "question": "4 لعنات من الدرجة الخاصة؟",
      "answer": "جوغو - ماهيتو - داغون - هانامي"
    },
    "500": {
      "question": [
        "عدد الأصابع التي كانت تملكها ثانوية جوجوتسو قبل انضمام يوجي إليهم 6 أصابع؟",
        "اللعنة التي واجهتها مي مي هي «لعنة الطاعون»؟",
        "لعنة توجي من الدرجة الثالثة؟",
        "سعت منظمة كيو لاغتيال الوعاء للحفاظ على نقاء تنغن؟",
        "تقنية غوجو «الحمراء» هي قدرة التنافر؟"
      ],
      "falseIndices": [
        1,
        3
      ]
    }
  },
  "ناروتو شيبودن": {
    "100": {
      "question": "4 كيكي غينكاي دمج عناصر؟",
      "answer": "الخشب - العاصفة - الجليد - الحمم"
    },
    "500": {
      "question": [
        "أصل النينجتسو يسمى الشينتو؟",
        "اسم القرد الذي استدعاه الهوكاجي الثالث تينما؟",
        "يرتدي ديدرا الخاتم في السبابة اليسرى؟",
        "المروحة الخاصة بحكيم المسارات استخدمها «كينكاكو»؟",
        "تمتلك كاغويا أوتسوتسوكي 6 أبعاد؟"
      ],
      "falseIndices": [
        0,
        1,
        2
      ]
    }
  },
  "هنتر": {
    "100": {
      "question": "4 مستخدمي نين من فئة الاستحضار؟",
      "answer": "شيزوكو - كايتو - كورتوبي - كورابيكا"
    },
    "500": {
      "question": [
        "اسم القنبلة التي استعملها نيترو «وردة الرجل الفقير»؟",
        "رقم إيلومي في اختبار الصيادين 301؟",
        "اسم المنطقة التي نشأت فيها عصابة العناكب هي المذنب؟",
        "«الرين» هو زيادة كمية الهالة المنبعثة من الجسم؟",
        "يشترط ليول أن يكون صاحب قدرة النين مدينًا له بمعروف حتى يتمكن من استعارة قدرته؟"
      ],
      "falseIndices": [
        2
      ]
    }
  },
  "هجوم العمالقة": {
    "100": {
      "question": "4 قتلوا بدون تدخل العمالقة؟",
      "answer": "كيث - ماغاث - فلوك - ساشا"
    },
    "500": {
      "question": [
        "كانت قصة البطل المارلي هيلوس مختلقة باتفاق بين الملك كارل فريتز وعائلة تايبر؟",
        "نايل أحد الأشخاص الذين تحولوا إلى عملاق بعد شرب النبيذ؟",
        "قتلت والدة هيستوريا على يد كيني أكرمان؟",
        "تنحدر يلينا في الحقيقة من عائلة مارلية؟",
        "إطلاق الشعلة الصفراء يعني نجاح المهمة؟"
      ],
      "falseIndices": []
    }
  }
};

const cards = [
  { image: 'جوجوتسو كايسن', name: 'يحيى', color: '#A478FF', posterOffset: -17 },
  { image: 'ناروتو شيبودن', name: 'حسين', color: '#FF902B', posterOffset: -9 },
  { image: 'هنتر', name: 'علي', color: '#43C86A', posterOffset: -11 },
  { image: 'هجوم العمالقة', name: 'مهند', color: '#704522', posterOffset: -2 },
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

function initialGame(count) {
  return { order: [], turn: 0, scores: Array(count).fill('0'), used: {}, active: null };
}

function questionKey(question) { return question.image + ':' + question.index; }

function nextQuestionIndex(used, cards, count) {
  for (let index = 0; index < count; index++) {
    if (cards.some(card => !used[questionKey({ image: card.image, index })])) return index;
  }
  return count;
}

function resolveAttempt(game, correct, expected) {
  if (!game.active || game.active !== expected || !game.order.length) return game;
  const active = game.active;
  const nextTurn = (game.turn + 1) % game.order.length;
  const scores = [...game.scores];
  if (correct) {
    const playerIndex = game.order[game.turn];
    scores[playerIndex] = String((Number(scores[playerIndex]) || 0) + active.points);
  }
  return { ...game, scores, turn: nextTurn, active: null,
    used: { ...game.used, [questionKey(active)]: correct ? 'answered' : 'unanswered' } };
}

function Poster({ image, name, color, posterOffset = 0, closed, delay, nameDelay, onOpenQuestion, onPlayVideo, score, onScoreChange, used, isCurrent, ready, roundIndex, hideScore = false }) {
  const [ratio, setRatio] = useState(4 / 9);
  return (
    <section className={'opening-card' + (isCurrent && ready ? ' is-current' : '')} style={{ '--theme-color': color, '--poster-offset': `${posterOffset}px`, '--poster-ratio': ratio, '--curtain-delay': `${delay}ms`, '--name-delay': `${nameDelay}ms` }}>
      <div className="player-identity">
        <h2 className="opening-name" style={{ color }}>{name}</h2>
        <button type="button" disabled={!ready} onClick={() => onPlayVideo(name)} aria-label={'تشغيل مقطع ' + name}
          title={'تشغيل مقطع ' + name} style={{ width: 'var(--avatar-size)', height: 'var(--avatar-size)', flex: '0 0 var(--avatar-size)', display: 'grid', placeItems: 'center', padding: 0, border: 0, borderRadius: '50%', background: 'transparent', cursor: ready ? 'pointer' : 'default' }}>
          <img className="player-avatar" style={{ display: 'block', ...(name === 'حسين' ? { objectPosition: '50% calc(25% + 5px)' } : {}) }} src={'/images/' + encodeURIComponent(name + '.png')} alt={name} />
        </button>
        <input className="player-score" data-player={name} style={{ visibility: hideScore ? 'hidden' : undefined }} type="text" inputMode="numeric"
          aria-label={'نقاط ' + name} value={score} disabled={!ready}
          onFocus={e => e.currentTarget.select()}
          onChange={e => { if (/^-?\d*$/.test(e.target.value)) onScoreChange(e.target.value); }}
          onBlur={() => onScoreChange(score === '' || score === '-' || !Number.isFinite(Number(score)) ? '0' : String(Number(score)))}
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
            {questionValues.map((points, index) => {
              const status = used[questionKey({ image, index })];
              return (
                <button key={index} className={'question-tile' + (status ? ' question-tile--used' : '')}
                  type="button" disabled={!ready || !!status || index !== roundIndex}
                  aria-label={image + ' - سؤال ' + (index + 1) + ' - ' + points + ' نقطة' + (status ? ' - انتهى' : '')}
                  onClick={() => onOpenQuestion({ image, name, color, points, index })}>
                  {points}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function questionFormat(index, alternateMode = false) {
  if (index === 1) return { seconds: 60, labels: ['عدد'] };
  if (index === 4) return { seconds: alternateMode ? 40 : 60, labels: ['40 ثانية'] };
  if (index === 5) return { seconds: 60, labels: ['صح أو خطأ'] };
  return { seconds: 60, labels: [] };
}

function SingleLineQuestion({ children, className = '' }) {
  const lineRef = useRef(null);
  const textRef = useRef(null);
  useLayoutEffect(() => {
    const line = lineRef.current;
    const text = textRef.current;
    let disposed = false;
    function fit() {
      if (disposed || !line || !text || line.clientWidth <= 0) return;
      text.style.fontSize = '';
      const naturalWidth = text.getBoundingClientRect().width;
      const available = Math.max(1, line.clientWidth - 2);
      if (naturalWidth > available) {
        const baseSize = parseFloat(window.getComputedStyle(text).fontSize);
        text.style.fontSize = (baseSize * available / naturalWidth) + 'px';
        const fittedWidth = text.getBoundingClientRect().width;
        if (fittedWidth > available) text.style.fontSize = (parseFloat(text.style.fontSize) * available / fittedWidth) + 'px';
      }
    }
    fit();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    observer?.observe(line);
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit);
    return () => { disposed = true; observer?.disconnect(); window.removeEventListener('resize', fit); };
  }, [children]);
  return <p ref={lineRef} className={'single-line-question ' + className}><span ref={textRef}>{children}</span></p>;
}

function CrosswordGrid({ letters, revealed, onReveal, showAnswer, cellSize }) {
  return (
    <div dir="ltr" aria-label="شبكة الحروف المتقاطعة" style={{
      display: 'grid', gridTemplateColumns: 'repeat(3, var(--crossword-cell))',
      gridAutoRows: 'var(--crossword-cell)', gap: 4, justifyContent: 'center',
      '--crossword-cell': cellSize || 'min(11vh, 24vw, 112px)',
    }}>
      {letters.map((letter, index) => {
        const open = showAnswer || revealed.includes(index);
        return (
          <button key={index} type="button" disabled={open}
            aria-label={open ? (letter ? 'الخانة ' + (index + 1) + ': ' + letter : 'الخانة ' + (index + 1) + ' فارغة') : 'إظهار الخانة ' + (index + 1)}
            onClick={() => onReveal(index)}
            style={{
              width: '100%', height: '100%', padding: 0, display: 'grid', placeItems: 'center',
              border: '1px solid #B39A63', borderRadius: 0,
              background: open && !letter ? '#555' : open ? '#E7E7E7' : '#292929',
              color: open ? '#111' : '#fff', opacity: 1,
              font: open ? '400 clamp(24px, 5.5vh, 56px)/1 Arial, sans-serif' : '400 clamp(20px, 4vh, 44px)/1 Arial, sans-serif',
              cursor: open ? 'default' : 'pointer',
            }}>{open ? (letter || '') : index + 1}</button>
        );
      })}
    </div>
  );
}

// Responsive numbered picture slots for the team character-memory challenge.
const guessCharacterLayouts = {
  100: { rows: [5, 5], size: 200 },
  300: { rows: [5, 4, 5], size: 248 },
  500: { rows: [7, 6, 7], size: 230 },
};

function GuessCharacterGrid({ points, images = [], revealImages = false, revealedCells = [], onReveal }) {
  const layout = guessCharacterLayouts[points] || guessCharacterLayouts[100];
  const columns = Math.max(...layout.rows);
  const rowCount = layout.rows.length;
  let nextIndex = 0;
  return (
    <div dir="ltr" aria-label="شبكة صور الذاكرة" style={{
      width: '100%', height: '100%', minWidth: 0, minHeight: 0,
      containerType: 'size', display: 'grid', placeItems: 'center',
    }}>
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
        '--guess-cell': points === 100 ? '200px' : `min(${layout.size}px, calc((100cqw - ${16 * (columns - 1)}px) / ${columns}), calc((100cqh - ${16 * (rowCount - 1)}px) / ${rowCount}))`,
      }}>
        {layout.rows.map((count, rowIndex) => (
          <div key={rowIndex} style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
            {Array.from({ length: count }, () => {
              const index = nextIndex++;
              const visible = (revealImages || revealedCells.includes(index)) && !!images[index];
              const canReveal = !!onReveal && !!images[index] && !visible;
              return (
                <button key={index} type="button" disabled={!canReveal} onClick={() => onReveal?.(index)} aria-label={(visible ? 'الصورة ' : 'صورة مخفية ') + (index + 1)} style={{
                  width: 'var(--guess-cell)', height: 'var(--guess-cell)',
                  position: 'relative', boxSizing: 'border-box', overflow: 'hidden',
                  display: 'grid', placeItems: 'center', borderRadius: 6, padding: 0, cursor: canReveal ? 'pointer' : 'default', opacity: 1,
                  border: visible ? '1px solid #77849A' : '1px solid #8A744B',
                  background: visible ? '#DDE0E4' : 'linear-gradient(145deg, #252521 0%, #181916 58%, #111210 100%)',
                  color: '#fff', font: '400 clamp(18px, 3vh, 34px)/1 Arial, sans-serif',
                }}>
                  {visible ? <img src={images[index]} alt={'الصورة ' + (index + 1)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : <>
                    <span aria-hidden="true" style={{
                      position: 'absolute', inset: '6%', border: '1px solid rgba(179,154,99,0.20)',
                      borderRadius: 3, pointerEvents: 'none',
                    }} />
                    <svg aria-hidden="true" viewBox="0 0 100 100" style={{ width: '48%', height: '48%', display: 'block' }}>
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#8A744B" strokeWidth="1.2" strokeDasharray="44 8" />
                      <path d="M35 36 C35 18 65 18 65 36 C65 47 50 47 50 60" fill="none" stroke="#CFB681" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="50" cy="73" r="4.5" fill="#CFB681" />
                    </svg>
                  </>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// Verified portrait assets and letter cards for the odd-one-out challenge.
function DifferentPortrait({ item, reveal, count = 4 }) {
  return (
    <div style={{
      width: 'min(300px, calc((100cqw - ' + (count - 1) + ' * clamp(8px, 1.5vw, 24px)) / ' + count + '), calc((100cqh - 2px) * 2 / 3))',
      aspectRatio: '2 / 3', boxSizing: 'border-box', overflow: 'hidden', border: '2px solid #B39A63',
      background: '#111', display: 'grid', placeItems: 'center',
    }}>
      {item.letter
        ? <span dir="ltr" style={{ color: '#fff', font: '400 clamp(64px, 12vh, 144px)/1 Arial, sans-serif' }}>{item.letter}</span>
        : <img src={'/images/' + encodeURIComponent(item.folder || 'المختلف') + '/' + encodeURIComponent(item.file)}
            alt={reveal ? item.name : 'صورة الشخصية'} draggable={false}
            style={{ width: '100%', height: '100%', minHeight: 0, objectFit: 'contain', display: 'block' }} />}
    </div>
  );
}

function QuestionScreen({ question, onClose, onResolve, teamNames }) {
  const format = questionFormat(question.index, question.alternateMode);
  const isImageRound = question.alternateMode && question.index === 4;
  const [imageIndex, setImageIndex] = useState(1);
  const imagePath = '/images/' + encodeURIComponent(question.name) + '/';
  useEffect(() => {
    if (!isImageRound) return;
    const images = Array.from({ length: 10 }, (_, index) => {
      const image = new Image();
      image.src = imagePath + (index + 1) + '.png';
      return image;
    });
    return () => { images.length = 0; };
  }, [isImageRound, imagePath]);
  const [showAnswer, setShowAnswer] = useState(false);
  const isGuessCharacter = !!teamNames && question.image === 'الذاكرة';
  const [memoryPhase, setMemoryPhase] = useState('ready');
  const [memoryOrder, setMemoryOrder] = useState([]);
  const [memoryShownCount, setMemoryShownCount] = useState(0);
  const [memorySeenCount, setMemorySeenCount] = useState(0);
  const [memoryAnswerRevealAll, setMemoryAnswerRevealAll] = useState(false);
  const [memoryAnswerRevealedCells, setMemoryAnswerRevealedCells] = useState([]);
  const [memoryOverlayOpen, setMemoryOverlayOpen] = useState(false);
  const [collectibleOverlay, setCollectibleOverlay] = useState(null);
  const [pictureOverlayOpen, setPictureOverlayOpen] = useState(false);
  const pictureTriggerRef = useRef(null);
  const shadowNameRef = useRef(null);
  const shadowButtonsRef = useRef(null);
  const revealGuessImages = memoryPhase === 'memorize';
  const memoryClock = useRef({ phase: 'ready', remaining: 60000 });
  const [revealedLetters, setRevealedLetters] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(format.seconds);
  const remainingMs = useRef(format.seconds * 1000);

  useEffect(() => {
    if (showAnswer || isGuessCharacter) return;
    let deadline = performance.now() + remainingMs.current;
    function tick() {
      remainingMs.current = Math.max(0, deadline - performance.now());
      setSecondsLeft(Math.ceil(remainingMs.current / 1000));
    }
    function resetTime(event) {
      if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (event.code !== 'KeyT' && event.key?.toLowerCase() !== 't') return;
      event.preventDefault();
      remainingMs.current = format.seconds * 1000;
      deadline = performance.now() + remainingMs.current;
      setSecondsLeft(format.seconds);
    }
    const timer = window.setInterval(tick, 100);
    window.addEventListener('keydown', resetTime);
    tick();
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', resetTime);
      remainingMs.current = Math.max(0, deadline - performance.now());
    };
  }, [showAnswer, format.seconds, isGuessCharacter]);
  const baseEntry = teamNames ? question.teamEntry : questionBank[question.image]?.[question.index];
  const alternateEntry = alternateQuestionBank[question.image]?.[question.points];
  const entry = question.alternateMode && alternateEntry ? alternateEntry : baseEntry;
  const text = typeof entry === 'string' ? entry : entry?.question;
  const isCrossword = !!teamNames && Array.isArray(entry?.crossword);
  const isCollectibles = !!teamNames && Array.isArray(entry?.collectibleImages);
  const isPictureQuestion = !!teamNames && typeof entry?.questionImage === 'string';
  const isDifferent = !!teamNames && Array.isArray(entry?.differentImages);
  const [differentOrder] = useState(() => {
    const images = [...(question.teamEntry?.differentImages || [])];
    if (question.teamEntry?.differentFixedOrder) return images;
    for (let i = images.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [images[i], images[j]] = [images[j], images[i]];
    }
    return images;
  });
  const isShadow = isPictureQuestion && question.image === 'الظل';
  const shadowAnswer = isShadow && showAnswer ? entry.pictureAnswers?.[0] : null;
  const displayedPicture = shadowAnswer?.image || entry?.questionImage;
  useLayoutEffect(() => {
    if (!shadowAnswer) return;
    const picture = pictureTriggerRef.current;
    const name = shadowNameRef.current;
    const buttons = shadowButtonsRef.current;
    if (!picture || !name || !buttons) return;
    function centerName() {
      const target = (picture.getBoundingClientRect().bottom + buttons.getBoundingClientRect().top) / 2;
      const slot = name.parentElement.getBoundingClientRect();
      name.style.transform = 'translateY(' + (target - (slot.top + slot.height / 2)) + 'px)';
    }
    centerName();
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(centerName) : null;
    observer?.observe(picture);
    observer?.observe(buttons);
    observer?.observe(name.parentElement);
    window.addEventListener('resize', centerName);
    return () => { observer?.disconnect(); window.removeEventListener('resize', centerName); };
  }, [shadowAnswer]);
  const isOneForAll = !!teamNames && question.image === 'ون فور ال';
  const isOneForAllVisual = isOneForAll && (isPictureQuestion || isCollectibles || isCrossword);
  const isOneForAllGeneral = isOneForAll && question.points === 100;
  const oneForAllFooter = isOneForAllGeneral ? 'max(clamp(220px, 27vh, 290px), calc(50vh - 48px))' : showAnswer ? 'auto' : isOneForAll && question.points >= 300 ? 'max(200px, calc(max(var(--question-edge-space), calc(50vh - 48px)) - 48px))' : 'max(var(--question-edge-space), calc(50vh - 48px))';
  const memoryLimit = Math.min({ 100: 6, 300: 9, 500: 12 }[question.points] || 0, memoryOrder.length);
  const memoryTesting = memoryPhase === 'test' || memoryPhase === 'finished';
  const memoryPreview = memoryShownCount > 0 ? entry?.images?.[memoryOrder[memoryShownCount - 1]] : undefined;
  const memoryAnswerImages = isGuessCharacter && showAnswer ? memoryOrder.slice(0, memorySeenCount).map(index => entry?.images?.[index]).filter(Boolean) : [];
  function renderMemoryAnswerImages() {
    if (!memoryAnswerImages.length) return null;
    const split = Math.ceil(memoryAnswerImages.length / 2);
    const thumbnailSize = `min(96px, max(1px, calc((50vw - 204px - ${(split - 1) * 6}px) / ${split})))`;
    const groups = [
      { side: 'right', images: memoryAnswerImages.slice(0, split), offset: 0 },
      { side: 'left', images: memoryAnswerImages.slice(split), offset: split },
    ];
    return (
      <>
        {groups.filter(group => group.images.length).map(group => (
          <span key={group.side} dir="rtl" aria-label="الصور التي ظهرت في الاختبار"
            style={{ position: 'absolute', ...(group.side === 'right' ? { left: 'calc(100% + 60px)' } : { right: 'calc(100% + 60px)' }), top: 'calc(50% + 24px)', transform: 'translateY(-50%)', zIndex: 2, display: 'flex', flexDirection: 'row', flexWrap: 'nowrap', alignItems: 'center', gap: 6 }}>
            {group.images.map((src, index) => (
              <img key={group.offset + index} src={src} alt={'صورة الاختبار ' + (group.offset + index + 1)} draggable={false}
                style={{ width: thumbnailSize, height: thumbnailSize, flex: '0 0 auto', objectFit: 'cover', display: 'block', border: '1px solid #B39A63', borderRadius: 6 }} />
            ))}
          </span>
        ))}
      </>
    );
  }

  function moveMemoryImage(direction) {
    if (memoryPhase !== 'test' || secondsLeft === 0 || memoryLimit === 0) return;
    const next = memoryShownCount + direction;
    if (next < 1 || next > memoryLimit) return;
    setMemoryShownCount(next);
    setMemorySeenCount(previous => Math.max(previous, next));
    setMemoryOverlayOpen(true);
  }

  function renderMemoryNavigation() {
    const locked = memoryPhase !== 'test' || secondsLeft === 0;
    return (
      <div dir="ltr" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        {[-1, 1].map(direction => {
          const disabled = locked || (direction < 0 ? memoryShownCount <= 1 : memoryShownCount >= memoryLimit);
          const label = direction < 0 ? 'الصورة السابقة' : 'الصورة التالية';
          return (
            <React.Fragment key={direction}>
              {direction === 1 && <bdi dir="ltr" style={{ color: '#CFB681', font: '400 clamp(18px, 2.5vh, 28px)/1 Arial, sans-serif', whiteSpace: 'nowrap' }}>{memoryShownCount} / {memoryLimit}</bdi>}
              <button type="button" aria-label={label} title={label} disabled={disabled}
                onClick={() => moveMemoryImage(direction)}
                style={{ display: 'grid', placeItems: 'center', width: 48, height: 48, padding: 0, boxSizing: 'border-box', background: '#171717', color: '#CFB681', border: '1px solid #B39A63', borderRadius: 6, cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.35 : 1 }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={direction < 0 ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} />
                </svg>
              </button>
            </React.Fragment>
          );
        })}
      </div>
    );
  }

  function startMemoryTest() {
    setSecondsLeft(60);
    setMemoryPhase('test');
  }

  function toggleMemoryImages() {
    if (showAnswer) {
      setMemoryAnswerRevealAll(previous => !previous);
      setMemoryAnswerRevealedCells([]);
      return;
    }
    if (memoryPhase === 'memorize') {
      startMemoryTest();
    } else {
      setMemoryOverlayOpen(false);
      const order = (entry?.images || []).map((_, index) => index);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      setMemoryOrder(order);
      setMemoryShownCount(0);
      setMemorySeenCount(0);
      setSecondsLeft(30);
      setMemoryPhase('memorize');
    }
  }

  useEffect(() => {
    if (!isGuessCharacter || showAnswer || (memoryPhase !== 'memorize' && memoryPhase !== 'test')) return;
    const duration = memoryPhase === 'memorize' ? 30000 : 60000;
    if (memoryClock.current.phase !== memoryPhase) {
      memoryClock.current = { phase: memoryPhase, remaining: duration };
    }
    let deadline = performance.now() + memoryClock.current.remaining;
    function tick() {
      const remaining = Math.max(0, deadline - performance.now());
      memoryClock.current.remaining = remaining;
      if (remaining <= 0) {
        window.clearInterval(timer);
        if (memoryPhase === 'memorize') {
          setSecondsLeft(60);
          setMemoryPhase('test');
        } else {
          setSecondsLeft(0);
          setMemoryPhase('finished');
        }
      } else {
        setSecondsLeft(Math.ceil(remaining / 1000));
      }
    }
    function resetTime(event) {
      if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      if (event.code !== 'KeyT' && event.key?.toLowerCase() !== 't') return;
      event.preventDefault();
      deadline = performance.now() + duration;
      memoryClock.current.remaining = duration;
      setSecondsLeft(duration / 1000);
    }
    const timer = window.setInterval(tick, 100);
    window.addEventListener('keydown', resetTime);
    tick();
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('keydown', resetTime);
      memoryClock.current.remaining = Math.max(0, deadline - performance.now());
    };
  }, [isGuessCharacter, memoryPhase, showAnswer]);

  const answer = isImageRound ? undefined : (typeof entry === 'object' && entry !== null ? entry.answer : undefined);
  function closePictureOverlay() {
    setPictureOverlayOpen(false);
    pictureTriggerRef.current?.focus();
  }
  function goBack() {
    if (isImageRound) onClose();
    else if (showAnswer) setShowAnswer(false);
    else onClose();
  }
  return (
    <section className={'question-screen' + (showAnswer ? ' answer-screen' : '') + (question.alternateMode ? ' alternate-question-mode' : '') + (isImageRound && !showAnswer ? ' image-question-screen' : '')}
      role="dialog" aria-modal="true" aria-labelledby="question-heading"
      style={{ '--theme-color': question.color, ...(isOneForAll ? { gridTemplateRows: isOneForAllVisual ? 'auto minmax(0, 1fr) ' + oneForAllFooter : 'minmax(0, 1fr) auto ' + oneForAllFooter, overflow: 'hidden', overscrollBehavior: 'none' } : (isPictureQuestion || isDifferent) ? { gridTemplateRows: 'auto minmax(0, 1fr) auto', padding: '0 clamp(12px, 3vw, 48px)', gap: 8, overflow: 'hidden', overscrollBehavior: 'none' } : (isCrossword || isGuessCharacter) ? { gridTemplateRows: 'auto minmax(0, 1fr) clamp(136px, 17vh, 176px)', padding: '0 clamp(12px, 3vw, 48px)', gap: 4 } : {}) }}
      onKeyDown={e => {
        if (e.key === 'Escape') { if (pictureOverlayOpen) { e.preventDefault(); e.stopPropagation(); closePictureOverlay(); } else if (collectibleOverlay !== null) setCollectibleOverlay(null); else if (memoryOverlayOpen) setMemoryOverlayOpen(false); else goBack(); }
        if (isImageRound && !showAnswer && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
          e.preventDefault();
          setImageIndex(previous => Math.max(1, Math.min(10, previous + (e.key === 'ArrowRight' ? 1 : -1))));
        }
      }}>
      <button className="question-back" type="button" autoFocus onClick={goBack} aria-label="العودة" title="العودة">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6L18 18M18 6L6 18" />
        </svg>
      </button>
      {isGuessCharacter && (
        <button className="question-mode-toggle" type="button" role="switch"
          aria-checked={showAnswer ? memoryAnswerRevealAll : revealGuessImages} aria-label="إظهار صور الذاكرة"
          title={showAnswer ? (memoryAnswerRevealAll ? 'إخفاء جميع الصور' : 'كشف جميع الصور') : revealGuessImages ? 'إنهاء الحفظ وبدء الاختبار' : 'بدء حفظ الصور لمدة 30 ثانية'}
          style={{ position: 'absolute', top: 16, bottom: 'auto', left: 'auto', right: 'auto', insetInlineEnd: 16, transform: 'none', zIndex: 30 }}
          onClick={toggleMemoryImages}>
          <span className="question-mode-track" aria-hidden="true"><span /></span>
        </button>
      )}
      <header className="question-header" style={teamNames ? { paddingTop: 12, transform: 'translateY(16px)', lineHeight: 1.15 } : undefined}>
        <h1 id="question-heading" style={teamNames ? { fontSize: '42px' } : undefined}>{isOneForAll && question.points === 100 ? 'أسئلة عامة' : isCrossword || isCollectibles || isPictureQuestion ? text : isGuessCharacter ? <span style={{ position: 'relative', display: 'inline-block' }}>الذاكرة{showAnswer && renderMemoryAnswerImages()}</span> : question.image}</h1>
        <span className="question-value" style={teamNames ? { fontSize: '42px' } : undefined}>{teamNames ? <bdi className="team-western-digits" lang="en-US" dir="ltr">{question.points}</bdi> : question.points} نقطة</span>
      </header>
      <div className="question-content" aria-live="polite" style={(isPictureQuestion || isDifferent || isOneForAllVisual) ? { transform: isOneForAll && !showAnswer ? 'translateY(40px)' : 'none', alignSelf: 'stretch', minHeight: 0, minWidth: 0, width: '100%', containerType: 'size', display: 'grid', placeItems: 'center' } : isGuessCharacter ? { transform: 'none', alignSelf: 'stretch', minHeight: 0, minWidth: 0 } : isCrossword ? { transform: 'none', display: 'grid', justifyItems: 'center', gap: 12, minHeight: 0 } : isOneForAllGeneral || (isOneForAll && !showAnswer) ? { transform: 'translateY(0px)' } : undefined}>
        {isDifferent ? (
          <div dir={entry.differentFixedOrder ? 'ltr' : 'rtl'} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'clamp(8px, 1.5vw, 24px)', width: '100%' }}>
            {(showAnswer ? differentOrder.filter(item => item.id === entry.differentAnswer) : differentOrder).map(item =>
              <DifferentPortrait key={item.id} item={item} reveal={showAnswer} count={differentOrder.length} />)}
          </div>
        ) : isPictureQuestion ? (
          showAnswer && !isShadow && Array.isArray(entry.pictureAnswers) ? (
            <div dir="rtl" style={{ display: 'grid', gridTemplateColumns: entry.pictureAnswers.length === 1 ? 'minmax(0, 1fr)' : 'repeat(2, minmax(0, 1fr))', alignItems: 'start', justifyItems: 'center', gap: 'clamp(16px, 4vw, 64px)', width: 'max-content', maxWidth: '100%' }}>
              {entry.pictureAnswers.map(item => (
                <div key={item.name} style={{ display: 'grid', justifyItems: 'center', gap: 10, minWidth: 0 }}>
                  <span style={{ color: '#CFB681', fontSize: 'clamp(24px, 3.5vh, 42px)', lineHeight: 1.15, textAlign: 'center' }}>{item.name}</span>
                  <div style={{
                    width: entry.pictureAnswers.length === 1 ? 'min(55vh, 80vw, 580px, 100cqw, calc(100cqh - 62px))' : 'min(55vh, 40vw, 520px, calc((100cqw - 64px) / 2), calc(100cqh - 62px))',
                    aspectRatio: '1 / 1', position: 'relative', boxSizing: 'border-box',
                    border: '2px solid #B39A63', borderRadius: 0, background: '#111',
                    overflow: 'hidden', display: 'grid', placeItems: 'center',
                  }}>
                    <img src={item.image} alt={item.name} draggable={false}
                      onError={event => { event.currentTarget.style.display = 'none'; }}
                      style={{ width: '100%', height: '100%', minHeight: 0, objectFit: 'contain', display: 'block' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
          <div style={{ display: 'grid', justifyItems: 'center', gap: 12 }}>
            <button type="button" ref={pictureTriggerRef} aria-label={question.image === 'الظل' ? 'تكبير صورة الظل' : 'تكبير صورة خمن الشخصية'} onClick={() => setPictureOverlayOpen(true)} style={{
              width: 'min(55vh, 80vw, 580px, 100cqw, calc(100cqh - 2px))', aspectRatio: '1 / 1',
              boxSizing: 'border-box', border: '2px solid #B39A63',
              borderRadius: 0, background: '#111', overflow: 'hidden',
              display: 'grid', placeItems: 'center', padding: 0, cursor: 'zoom-in',
            }}>
              <img src={displayedPicture} alt={shadowAnswer?.name || (isShadow ? 'صورة الظل' : 'صورة خمن الشخصية')} draggable={false}
                style={{ width: '100%', height: '100%', minHeight: 0, objectFit: 'contain', display: 'block' }} />
            </button>
            {showAnswer && entry.answer && <p>{entry.answer}</p>}
          </div>
          )
        ) : isCollectibles ? (
          <div dir="ltr" style={{ display: 'grid', justifyItems: 'center', gap: 'clamp(8px, 1.4vh, 16px)', width: '100%' }}>
            {showAnswer ? entry.collectibleAnswers.map((item, index) => (
              <div key={index} style={{ width: 'min(380px, 70vw)', height: 'min(clamp(60px, 10vh, 108px), calc((100cqh - 3 * clamp(8px, 1.4vh, 16px)) / 4))', padding: '6px 18px', boxSizing: 'border-box', display: 'grid', placeItems: 'center', background: '#f3f1eb', border: '1px solid #B39A63', borderRadius: 6 }}>
                <img src={item.logo} alt={item.name} style={{ width: '100%', height: '100%', minHeight: 0, objectFit: 'contain', display: 'block' }} />
              </div>
            )) : entry.collectibleImages.map((src, index) => (
              <button key={index} type="button" aria-label={'فتح الصورة ' + (index + 1)} onClick={() => setCollectibleOverlay(index)}
                style={{ width: 'min(clamp(64px, 10vh, 108px), calc((100cqh - 3 * clamp(8px, 1.4vh, 16px)) / 4))', aspectRatio: '1', padding: 0, display: 'grid', placeItems: 'center', border: '1px solid #B39A63', borderRadius: 6, background: 'linear-gradient(145deg, #252521, #111210)', color: '#CFB681', font: '400 clamp(24px, 4vh, 44px)/1 Arial, sans-serif', cursor: 'pointer' }}>{index + 1}</button>
            ))}
          </div>
        ) : isGuessCharacter ? (
          <GuessCharacterGrid points={question.points} images={entry?.images || []}
            revealImages={showAnswer ? memoryAnswerRevealAll : revealGuessImages}
            revealedCells={showAnswer ? memoryAnswerRevealedCells : []}
            onReveal={showAnswer && !memoryAnswerRevealAll ? index => setMemoryAnswerRevealedCells(previous => previous.includes(index) ? previous : [...previous, index]) : undefined} />
        ) : isCrossword ? (
          <div className="crossword-layout" dir="ltr" style={isOneForAll ? { transform: 'none' } : undefined}>
            <div className="crossword-main-grid">
              <CrosswordGrid letters={entry.crossword} revealed={revealedLetters} showAnswer={showAnswer} cellSize={isOneForAll ? 'min(11vh, 24vw, 112px, calc((100cqh - 24px) / 5))' : undefined}
                onReveal={index => setRevealedLetters(previous => previous.includes(index) ? previous : [...previous, index])} />
            </div>
            <div className="crossword-collected" dir="rtl" style={{ position: 'relative' }}
              aria-label={showAnswer ? 'الإجابة الصحيحة: ' + entry.answer : 'الحروف المكتشفة حسب ترتيب فتحها'}>
              {!showAnswer && secondsLeft <= 40 && entry.hint && (
                <span role="status" style={{ position: 'absolute', bottom: 'calc(100% + 12px)', left: 0, right: 0, textAlign: 'center', color: '#fff', font: '400 clamp(24px, 3vw, 42px)/1.2 Lalezar, sans-serif' }}>{entry.hint}</span>
              )}
              {Array.from({ length: 8 }, (_, index) => {
                const letters = showAnswer ? Array.from(entry.answer || '') : [revealedLetters.includes(entry.initialLetterCell) ? entry.answer[0] : '', ...revealedLetters.filter(cell => cell !== entry.initialLetterCell).map(cell => entry.crossword[cell]).filter(Boolean)];
                return <span className="crossword-collected-cell" key={index}>{letters[index] || ''}</span>;
              })}
              {showAnswer && entry.answer && (
                <div style={{ position: 'absolute', top: 'calc(100% + 16px)', left: 0, right: 0, textAlign: 'center', color: '#fff', font: '400 clamp(22px, 2.5vw, 40px)/1.3 Lalezar, sans-serif' }}>
                  <div>{entry.answer}</div>
                  <div style={{ fontSize: '0.8em' }}>{entry.answerDetail}</div>
                </div>
              )}
            </div>
          </div>
        ) : isImageRound && !showAnswer ? (
          <div className="image-question-gallery" dir="ltr">
            <button className="image-question-nav" type="button" disabled={imageIndex === 1}
              aria-label="الصورة السابقة" onClick={() => setImageIndex(previous => Math.max(1, previous - 1))}>
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>
            </button>
            <div className="image-question-frame">
              <img src={imagePath + imageIndex + '.png'} alt={'الصورة ' + imageIndex} draggable={false} />
              <span className="image-question-count">{imageIndex} / 10</span>
            </div>
            <button className="image-question-nav" type="button" disabled={imageIndex === 10}
              aria-label="الصورة التالية" onClick={() => setImageIndex(previous => Math.min(10, previous + 1))}>
              <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
            </button>
          </div>
        ) : Array.isArray(text) ? (
          <div className="true-false-questions" dir="rtl">
            {text.map((statement, index) => (
              <SingleLineQuestion key={index} className={showAnswer && entry.falseIndices?.includes(index) ? 'true-false-incorrect' : ''}>{statement}</SingleLineQuestion>
            ))}
          </div>
        ) : (
          showAnswer ? (isOneForAllGeneral ? <SingleLineQuestion>{answer || 'لم تُضف الإجابة بعد'}</SingleLineQuestion> : <p>{answer || 'لم تُضف الإجابة بعد'}</p>) : <SingleLineQuestion>{text || 'لم يُضف نص السؤال بعد'}</SingleLineQuestion>
        )}
      </div>
      <div className="question-actions" style={(isShadow || isDifferent) ? { display: 'grid', gridTemplateRows: '120px auto', justifyItems: 'center', alignItems: 'center', alignSelf: 'end', paddingBottom: 16, gap: 6 } : isOneForAll && !showAnswer ? { transform: 'translateY(40px)' } : !isOneForAll && (isCrossword || isGuessCharacter || isPictureQuestion) ? { paddingBottom: 16, gridTemplateRows: showAnswer ? undefined : 'auto auto', alignSelf: 'end', gap: 6 } : undefined}>
      {shadowAnswer && <div className="question-timer" dir="rtl" style={{ fontSize: 88 }}><span ref={shadowNameRef} style={{ display: 'block' }}>{shadowAnswer.name}</span></div>}
      {isDifferent && showAnswer && <div dir="rtl" style={{ display: 'grid', placeItems: 'center', textAlign: 'center', color: '#fff', fontSize: 'clamp(24px, 3vw, 48px)', lineHeight: 1.2, width: '100%' }}>{entry.answer}</div>}
      {!showAnswer && (
        <div className={'question-timer' + (secondsLeft <= 10 ? ' question-timer--urgent' : '')}
          role="timer" aria-label={'الوقت المتبقي: ' + secondsLeft + ' ثانية'} style={isGuessCharacter ? { fontSize: 'calc(clamp(48px, 8vh, 88px) + 16px)', height: 'clamp(48px, 8vh, 88px)', minHeight: 0, transform: 'translateY(8px)' } : isCrossword && !isOneForAll ? { fontSize: 'clamp(48px, 8vh, 88px)', minHeight: 0 } : undefined}>
          <span>{String(secondsLeft).padStart(2, '0')}</span>
          {secondsLeft === 0 && <small>انتهى الوقت</small>}
        </div>
      )}
      {isGuessCharacter && memoryTesting && !showAnswer && (
        <div dir="ltr" style={{
          position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)',
          display: 'flex', alignItems: 'center', gap: 'clamp(8px, 1vw, 18px)',
          zIndex: 2,
        }}>
          {renderMemoryNavigation()}

        </div>
      )}
        <div ref={isShadow ? shadowButtonsRef : undefined} style={(isShadow || isDifferent) ? { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, whiteSpace: 'nowrap' } : { display: 'contents' }}>
        {showAnswer ? (
          <>
            {teamNames ? teamNames.map((name, index) => (
              <button key={index} className="answer-correct" type="button" style={{ color: teams[index].color, borderColor: teams[index].color }} onClick={() => onResolve(true, question, index)}>
                {name} <bdi className="team-western-digits" lang="en-US" dir="ltr">+{question.points}</bdi>
              </button>
            )) : <button className="answer-correct" type="button" onClick={() => onResolve(true, question)}>إجابة صحيحة +{question.points}</button>}
            <button className="answer-pass" type="button" onClick={() => onResolve(false, question)}>بدون نقاط</button>
          </>
        ) : (
          <button className="show-answer" type="button" style={isGuessCharacter ? { justifySelf: 'left' } : undefined} onClick={() => {
            if (isGuessCharacter) {
              setMemoryAnswerRevealAll(false);
              setMemoryAnswerRevealedCells([]);
              setMemoryOverlayOpen(false);
            }
            setShowAnswer(true);
          }}>الإجابة الصحيحة</button>
        )}
        </div>
      </div>
      {isPictureQuestion && pictureOverlayOpen && (
        <div role="dialog" aria-modal="true" aria-label={question.image === 'الظل' ? 'صورة الظل المكبرة' : 'صورة خمن الشخصية المكبرة'} onClick={closePictureOverlay}
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(0,0,0,0.82)', display: 'grid', placeItems: 'center' }}>
          <img src={displayedPicture} alt={shadowAnswer?.name || (isShadow ? 'صورة الظل' : 'صورة خمن الشخصية')} draggable={false} onClick={event => event.stopPropagation()}
            style={{ width: 'min(85vh, 90vw)', height: 'min(85vh, 90vw)', objectFit: 'contain', display: 'block', border: '1px solid #B39A63', background: '#111' }} />
          <button type="button" autoFocus aria-label="إغلاق الصورة" onClick={event => { event.stopPropagation(); closePictureOverlay(); }}
            style={{ position: 'absolute', top: 16, right: 16, background: '#171717', color: '#fff', border: '1px solid #B39A63', borderRadius: 6, width: 40, height: 40, fontSize: 26, cursor: 'pointer' }}>×</button>
        </div>
      )}
      {isCollectibles && collectibleOverlay !== null && !showAnswer && (
        <div role="dialog" aria-modal="true" aria-label={'مقتنيات ' + (collectibleOverlay + 1)} onClick={() => setCollectibleOverlay(null)}
          style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(0,0,0,0.82)', display: 'grid', placeItems: 'center' }}>
          <img src={entry.collectibleImages[collectibleOverlay]} alt={'مقتنيات ' + (collectibleOverlay + 1)} draggable={false} onClick={event => event.stopPropagation()}
            style={{ width: 'min(74vh, 85vw, 760px)', height: 'min(74vh, 85vw, 760px)', objectFit: 'contain', display: 'block', border: '1px solid #B39A63', borderRadius: 8, background: '#111' }} />
          <button type="button" aria-label="إغلاق الصورة" onClick={() => setCollectibleOverlay(null)}
            style={{ position: 'absolute', top: 16, right: 16, background: '#171717', color: '#fff', border: '1px solid #B39A63', borderRadius: 6, width: 40, height: 40, fontSize: 26, cursor: 'pointer' }}>×</button>
        </div>
      )}
      {isGuessCharacter && memoryTesting && memoryOverlayOpen && memoryPreview && !showAnswer && (
        <div role="dialog" aria-modal="true" aria-label="الصورة المختارة للاختبار" onClick={() => setMemoryOverlayOpen(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 40, background: 'rgba(0,0,0,0.82)', display: 'grid', placeItems: 'center' }}>
          <div onClick={event => event.stopPropagation()} style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
            <img src={memoryPreview} alt="الصورة المطلوب تذكر موقعها" draggable={false}
              style={{ width: 'min(58vh, 80vw, 600px)', aspectRatio: '1', objectFit: 'contain', display: 'block', border: '1px solid #8A744B', borderRadius: 8 }} />
            <div dir="ltr" style={{ display: 'flex', alignItems: 'center', gap: 20, color: '#fff', font: '400 26px/1 Arial, sans-serif' }}>
              <span>{String(secondsLeft).padStart(2, '0')}</span>
              {renderMemoryNavigation()}
            </div>
          </div>
          <button type="button" aria-label="إغلاق الصورة" onClick={() => setMemoryOverlayOpen(false)}
            style={{ position: 'absolute', top: 16, right: 16, background: '#171717', color: '#fff', border: '1px solid #B39A63', borderRadius: 6, width: 40, height: 40, fontSize: 26, cursor: 'pointer' }}>×</button>
        </div>
      )}
    </section>
  );
}

// This animation is mounted inside the individual board, not on a separate screen.
function BoardScoreTransfer({ result, ready, boardRef, onDone }) {
  const [stage, setStage] = useState('totals');
  const [targets, setTargets] = useState({});
  const [arrived, setArrived] = useState(false);
  const reducedMotion = useRef(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => {
      const positions = {};
      boardRef.current?.querySelectorAll('.player-score[data-player]').forEach(node => {
        const rect = node.getBoundingClientRect();
        positions[node.dataset.player] = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      });
      if (Object.keys(positions).length !== cards.length) { onDone(); return; }
      setTargets(positions);
      setStage('shares');
    }, reducedMotion.current ? 250 : 1800);
    return () => window.clearTimeout(timer);
  }, [ready, boardRef, onDone]);
  useEffect(() => {
    if (stage !== 'shares') return;
    const start = window.setTimeout(() => setArrived(true), reducedMotion.current ? 0 : 300);
    const finish = window.setTimeout(onDone, reducedMotion.current ? 300 : 1650);
    return () => { window.clearTimeout(start); window.clearTimeout(finish); };
  }, [stage, onDone]);
  return (
    <div className="board-score-transfer" aria-live="polite">
      {teams.map((team, index) => {
        const total = Number(result.scores[index]) || 0;
        const origin = index === 0 ? '75vw' : '25vw';
        return stage === 'totals'
          ? <div key={team.id} className="board-transfer-total" style={{ left: origin, color: '#FFFFFF' }}>
              <span className="board-transfer-number" lang="en-US" dir="ltr">{total}</span>
            </div>
          : membersForTeam(index, result.swapped).map((member, memberIndex) => {
              const target = targets[member];
              return <span key={member} className={'board-transfer-share' + (arrived ? ' board-transfer-share--arrived' : '')}
                lang="en-US" dir="ltr" style={{
                  left: arrived ? target.x + 'px' : origin,
                  top: arrived ? target.y + 'px' : '50vh',
                  '--share-offset': memberIndex === 0 ? '-65%' : '65%',
                  color: arrived ? cards.find(card => card.name === member).color : '#FFFFFF',
                }}>{total / 2}</span>;
            });
      })}
    </div>
  );
}

const playerVideoFiles = {
  'علي': 'A.mp4',
  'مهند': 'M.mp4',
  'حسين': 'H.mp4',
  'يحيى': 'Y.mp4',
};

function playerScreenIsFullscreen() {
  return Boolean(document.fullscreenElement || window.matchMedia('(display-mode: fullscreen)').matches ||
    (Math.abs(window.innerWidth - window.screen.width) <= 3 && Math.abs(window.innerHeight - window.screen.height) <= 3));
}

function useVideoFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(playerScreenIsFullscreen);
  useEffect(() => {
    const mediaQuery = window.matchMedia('(display-mode: fullscreen)');
    const update = () => setIsFullscreen(playerScreenIsFullscreen());
    window.addEventListener('resize', update);
    document.addEventListener('fullscreenchange', update);
    mediaQuery.addEventListener('change', update);
    update();
    return () => {
      window.removeEventListener('resize', update);
      document.removeEventListener('fullscreenchange', update);
      mediaQuery.removeEventListener('change', update);
    };
  }, []);
  return isFullscreen;
}

function handleVideoPlaybackKey(event, video, onPauseChange) {
  if (!video || event.ctrlKey || event.altKey || event.metaKey) return;
  const key = event.code === 'Space' ? ' ' : event.key;
  if (![' ', 'ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'].includes(key)) return;
  event.preventDefault();
  event.stopPropagation();
  if (key === ' ') {
    if (event.repeat) return;
    const pause = !video.paused;
    onPauseChange?.(pause);
    if (pause) video.pause();
    else video.play().catch(() => {});
  } else if (key === 'ArrowUp' || key === 'ArrowDown') {
    const step = key === 'ArrowUp' ? 0.1 : -0.1;
    video.volume = Math.max(0, Math.min(1, Math.round((video.volume + step) * 10) / 10));
    if (key === 'ArrowUp') video.muted = false;
  } else if (Number.isFinite(video.duration)) {
    const step = key === 'ArrowRight' ? 5 : -5;
    video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + step));
  }
}

function PlayerVideo({ name, onClose }) {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);
  const isFullscreen = useVideoFullscreen();
  const asset = playerVideoAssets[playerVideoFiles[name]];
  const videoUrl = '/media-cache/' + asset.cacheFile;
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => { if (dialog?.open) dialog.close(); };
  }, []);
  useLayoutEffect(() => {
    if (isFullscreen) videoRef.current?.focus();
  }, [isFullscreen]);
  function handlePlaybackKey(event) {
    handleVideoPlaybackKey(event, videoRef.current);
  }
  return (
    <dialog ref={dialogRef} onKeyDownCapture={handlePlaybackKey} aria-label={'مقطع ' + name} onCancel={event => { event.preventDefault(); onClose(); }}
      style={{ position: 'fixed', inset: 0, width: '100vw', height: '100dvh', maxWidth: 'none', maxHeight: 'none', margin: 0, padding: 0, border: 0, overflow: 'hidden', background: '#000', color: '#fff' }}>
      {!failed ? <video ref={videoRef} tabIndex={-1} src={videoUrl} autoPlay playsInline onEnded={onClose} onError={() => setFailed(true)}
        style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', background: '#000', outline: 'none' }} />
        : <div role="alert" dir="rtl" style={{ position: 'absolute', inset: 0, display: 'grid', placeContent: 'center', textAlign: 'center', fontFamily: 'Lalezar, sans-serif', fontSize: 26 }}>
            تعذر تشغيل مقطع {name} ({playerVideoFiles[name]}). أعد تشغيل المشروع بعد اكتمال تنزيل المقطع المحلي.
          </div>}
      {!isFullscreen && <button type="button" className="question-back" autoFocus aria-label="إغلاق المقطع" title="إغلاق المقطع"
        style={{ zIndex: 2, color: '#fff', borderColor: '#fff', background: 'rgba(0,0,0,.7)' }} onClick={onClose}>×</button>}
    </dialog>
  );
}

function IndividualSection({ initialScores, teamResult, onFirstQuestion, skipIntro = false }) {
  const boardRef = useRef(null);
  const [transferDone, setTransferDone] = useState(skipIntro || !teamResult);
  const finishScoreTransfer = React.useCallback(() => setTransferDone(true), []);
  const [alternateQuestionMode, setAlternateQuestionMode] = useState(false);
  const [playerVideo, setPlayerVideo] = useState(null);
  const [game, setGame] = useState(() => {
    const delays = skipIntro ? randomCurtainDelays(cards.length) : [];
    const order = skipIntro ? cards.map((_, i) => i).sort((a, b) => delays[a] - delays[b]) : [];
    return { ...initialGame(cards.length), scores: [...initialScores], ...(skipIntro ? { order, turn: 0 } : {}) };
  });
  const [ready, setReady] = useState(skipIntro);
  const [visibleCategoryRound, setVisibleCategoryRound] = useState(0);
  const [{ closed, delays, nameDelays }, setCurtains] = useState({
    closed: skipIntro,
    delays: Array(cards.length).fill(0),
    nameDelays: Array(cards.length).fill(0),
  });
  const activeQuestion = game.active;
  useEffect(() => {
    if (activeQuestion) onFirstQuestion?.();
  }, [activeQuestion, onFirstQuestion]);
  const currentIndex = game.order[game.turn];
  const currentPlayer = cards[currentIndex];
  const totalQuestions = cards.length * questionValues.length;
  const usedCount = Object.keys(game.used).length;
  const roundIndex = nextQuestionIndex(game.used, cards, questionValues.length);
  const finished = usedCount === totalQuestions;

  useEffect(() => {
    if (!closed || !ready || activeQuestion || roundIndex <= visibleCategoryRound) return;
    const timer = window.setTimeout(() => {
      setVisibleCategoryRound(previous => Math.max(previous, roundIndex));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [closed, ready, activeQuestion, roundIndex, visibleCategoryRound]);

  useEffect(() => {
    if (skipIntro && closed && delays.every(delay => delay === 0) && nameDelays.every(delay => delay === 0)) { setReady(true); return; }
    setReady(false);
    if (!closed) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const maxNames = Math.max(0, ...nameDelays);
    const wait = reducedMotion ? 10 : 5400 + Math.max(0, ...delays) + maxNames + 350 + maxNames + 350;
    const timer = window.setTimeout(() => setReady(true), wait);
    return () => window.clearTimeout(timer);
  }, [closed, delays, nameDelays, skipIntro]);

  // Automatically reveal the individual board once it has painted after the video.
  useEffect(() => {
    if (!teamResult || closed || game.order.length) return;
    const timer = window.setTimeout(() => {
      const nextDelays = randomCurtainDelays(cards.length);
      const order = cards.map((_, i) => i).sort((i, j) => nextDelays[i] - nextDelays[j]);
      setGame(g => g.order.length ? g : { ...g, order, turn: 0 });
      setReady(false);
      setCurtains({
        closed: true,
        delays: nextDelays,
        nameDelays: randomCurtainDelays(cards.length),
      });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [teamResult, closed, game.order.length]);

  function toggleCurtains() {
    const next = !closed;
    const nextDelays = next
      ? (game.order.length ? cards.map((_, i) => game.order.indexOf(i) * 500) : randomCurtainDelays(cards.length))
      : Array(cards.length).fill(0);
    if (next && !game.order.length) {
      const order = cards.map((_, i) => i).sort((i, j) => nextDelays[i] - nextDelays[j]);
      setGame(g => g.order.length ? g : { ...g, order, turn: 0 });
    }
    setReady(false);
    setCurtains({
      closed: next,
      delays: nextDelays,
      nameDelays: next ? randomCurtainDelays(cards.length) : Array(cards.length).fill(0),
    });
  }
  function playPlayerVideo(name) {
    if (!closed || !ready || !transferDone || activeQuestion || playerVideo || !playerVideoFiles[name]) return;
    onFirstQuestion?.(); // Stop the transition music before playing a player video.
    setPlayerVideo(name);
  }
  function openQuestion(question) {
    if (!ready || !transferDone || finished || playerVideo) return;
    setGame(g => {
      if (g.active || !g.order.length || g.used[questionKey(question)] ||
        question.index !== nextQuestionIndex(g.used, cards, questionValues.length)) return g;
      return { ...g, active: { ...question, alternateMode: alternateQuestionMode } };
    });
  }
  function closeQuestion() {
    setGame(g => g.active ? { ...g, active: null } : g);
  }
  function changeScore(index, value) {
    setGame(g => ({ ...g, scores: g.scores.map((score, i) => i === index ? value : score) }));
  }
  return (
    <>
      {closed && ready && transferDone && !activeQuestion && (
        <div className="question-mode-panel">
          <div className="question-format-labels" aria-label="أنواع الأسئلة">
            {[5, 4, 1].map(index => (
              <span key={index} className="question-format-label"
                style={{ visibility: visibleCategoryRound >= index ? 'visible' : 'hidden' }}
                aria-hidden={visibleCategoryRound < index}>
                {questionFormat(index).labels[0]}
              </span>
            ))}
          </div>
          <button className="question-mode-toggle" type="button" role="switch"
            aria-checked={alternateQuestionMode} aria-label="نموذج السؤال البديل"
            onClick={() => setAlternateQuestionMode(value => !value)}>
            <span className="question-mode-track" aria-hidden="true"><span /></span>
          </button>
        </div>
      )}
      {!closed && !activeQuestion && <button className="curtain-toggle" type="button" aria-pressed={false}
        onClick={toggleCurtains}>
        إنزال الستائر
      </button>}
      <main ref={boardRef} className="opening" aria-hidden={activeQuestion ? true : undefined}
        style={{ visibility: activeQuestion ? 'hidden' : undefined, '--last-curtain-delay': `${Math.max(0, ...delays)}ms`, '--last-question-delay': `${Math.max(0, ...nameDelays)}ms` }}>
        {cards.map((card, index) => <Poster key={card.image} {...card} closed={closed}
          delay={delays[index]} nameDelay={nameDelays[index]} onOpenQuestion={openQuestion} onPlayVideo={playPlayerVideo}
          score={game.scores[index]} onScoreChange={value => changeScore(index, value)}
          used={game.used} roundIndex={roundIndex} hideScore={!transferDone} ready={ready && transferDone && !activeQuestion} isCurrent={!finished && currentIndex === index} />)}
        {teamResult && closed && ready && !transferDone && <BoardScoreTransfer result={teamResult} ready={ready} boardRef={boardRef} onDone={finishScoreTransfer} />}
      </main>
      {closed && ready && transferDone && !activeQuestion && currentPlayer && (
        <div className="turn-status" role="status" style={{ '--player-color': finished ? '#fff' : currentPlayer.color }}>
          <span>{finished ? 'انتهت جميع الأسئلة' : 'الدور: ' + currentPlayer.name}</span>
          <span className="turn-remaining">{usedCount} / {totalQuestions}</span>
        </div>
      )}
      {activeQuestion && currentPlayer && <QuestionScreen key={questionKey(activeQuestion)} question={activeQuestion}
        onClose={closeQuestion} onResolve={(correct, expected) => setGame(g => resolveAttempt(g, correct, expected))} />}
      {playerVideo && <PlayerVideo key={playerVideo} name={playerVideo} onClose={() => setPlayerVideo(null)} />}
    </>
  );
}
// Team section and durable first-section data, independent of the individual board.
const teamCategories = ['الذاكرة', 'المختلف', 'ون فور ال', 'الظل'];
const teamQuestionValues = [100, 100, 300, 300, 500];
function teamValuesFor(category) {
  return category === 'الظل' || category === 'المختلف' ? teamQuestionValues.slice(0, 4) : teamQuestionValues;
}
const teams = [
  { id: 'team-1', name: 'الفريق 1', members: ['مهند', 'حسين'], color: '#639BA5' },
  { id: 'team-2', name: 'الفريق 2', members: ['علي', 'يحيى'], color: '#AA6668' },
];
function defaultTeamName(index) {
  return teams[index].name;
}
function membersForTeam(index, swapped = false) {
  return teams[swapped ? 1 - index : index].members;
}
const teamQuestionBank = {
  'المختلف': {
    0: {
      question: 'المختلف',
      differentImages: [
        { id: 'itachi', name: 'إيتاشي', file: 'Itachi.png' },
        { id: 'meimei', name: 'مي مي', file: 'Mei Mei.png' },
        { id: 'kurapika', name: 'كورابيكا', file: 'Kurapika.png' },
        { id: 'rengoku', name: 'رينغوكو', file: 'Rengoku.png' },
      ],
      differentAnswer: 'kurapika',
      answer: 'الشخص الوحيد الذي لا يستعمل غربان',
    },
    1: {
      question: 'المختلف',
      differentImages: [
        { id: 'falco', name: 'فالكو', file: 'Falco.png' },
        { id: 'johan', name: 'يوهان', file: 'Johan.png' },
        { id: 'tokito', name: 'توكيتو', file: 'Tokito.png' },
        { id: 'maki', name: 'ماكي', file: 'Maki.png' },
      ],
      differentAnswer: 'falco',
      answer: 'الشخص الوحيد الذي ليس له توأم',
    },
    2: {
      question: 'المختلف',
      differentImages: ['C', 'D', 'F', 'M', 'X', 'Y'].map(letter => ({ id: letter, letter })),
      differentFixedOrder: true,
      differentAnswer: 'Y',
      answer: 'الحرف الوحيد من بينهم الذي يحمله شخصين',
    },
    3: {
      question: 'المختلف',
      differentImages: [
        { id: 'blue-pegasus', name: 'بلو بيغاسوس', file: 'Blue Pegasus.png' },
        { id: 'oracion-seis', name: 'أوراسيون سيس', file: 'Oración Seis.png' },
        { id: 'phantom-lord', name: 'فانتوم لورد', file: 'Phantom Lord.png' },
        { id: 'quatro-cerberus', name: 'كواترو سيربيروس', file: 'Quatro Cerberus.png' },
        { id: 'red-lizard', name: 'ريد ليزارد', file: 'Red Lizard.png' },
        { id: 'twilight-ogre', name: 'توايلايت أوغر', file: 'Twilight Ogre.png' },
      ].map(item => ({ ...item, folder: 'المختلف4' })),
      differentAnswer: 'oracion-seis',
      answer: 'النقابة الوحيدة المظلمة',
    },
  },
  'الظل': Object.fromEntries([
    ['Han', 'هان'],
    ['Grisha', 'غريشا'],
    ['Tengen', 'تينغن'],
    ['Dazai', 'دازاي'],
  ].map(([file, name, answerFile = file + '2.png'], index) => [index, {
    question: 'الظل',
    questionImage: '/images/' + encodeURIComponent('الظل') + '/' + file + '.png',
    pictureAnswers: [
      { name, image: '/images/' + encodeURIComponent('الظل') + '/' + answerFile },
    ],
  }])),
  'الذاكرة': {
    0: {
      question: 'الذاكرة',
      answer: 'غون',
      images: Array.from({ length: 10 }, (_, index) => `/images/Gon/${index + 1}.png`),
    },
    1: {
      question: 'الذاكرة',
      answer: 'نزيكو',
      images: Array.from({ length: 10 }, (_, index) => `/images/Nezuko/${index + 1}.png`),
    },
    2: {
      question: 'الذاكرة',
      answer: 'نيمايا',
      images: Array.from({ length: 14 }, (_, index) => `/images/Nemea/${index + 1}.png`),
    },
    3: {
      question: 'الذاكرة',
      answer: 'فيجيتا',
      images: Array.from({ length: 14 }, (_, index) => `/images/Vegeta/${index + 1}.png`),
    },
    4: {
      question: 'الذاكرة',
      answer: 'أول مايت',
      images: Array.from({ length: 20 }, (_, index) => `/images/All%20Might/${index + 1}.png`),
    },
  },
  'ون فور ال': {
    0: {
      question: 'من جنّد كايغاكو؟',
      answer: 'كوكوشيبو',
    },
    1: {
      question: 'ما قدرة جهة الغرب في بانكاي ياماموتو؟',
      answer: 'تغليف جسده بالنيران',
    },
    2: {
      question: 'مقتنيات',
      collectibleImages: Array.from({ length: 4 }, (_, index) => '/images/' + encodeURIComponent('مقتنيات') + '/' + (index + 1) + '.png'),
      collectibleAnswers: [
        { name: 'Attack on Titan', logo: '/images/%D8%B4%D8%B9%D8%A7%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%86%D9%85%D9%8A/Attack%20on%20Titan.png' },
        { name: 'Demon Slayer', logo: '/images/%D8%B4%D8%B9%D8%A7%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%86%D9%85%D9%8A/Demon%20Slayer.png' },
        { name: 'Death Note', logo: '/images/%D8%B4%D8%B9%D8%A7%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%86%D9%85%D9%8A/Death%20Note.png' },
        { name: 'Hunter x Hunter', logo: '/images/%D8%B4%D8%B9%D8%A7%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%86%D9%85%D9%8A/Hunter%20x%20Hunter.png' },
      ],
    },
    3: {
      question: 'خمن الشخصية',
      questionImage: '/images/' + encodeURIComponent('خمن الشخصية.png'),
      pictureAnswers: [
        { name: 'عملاق العربة', image: '/images/' + encodeURIComponent('خمن الشخصية') + '/' + encodeURIComponent('Cart Titan.png') },
        { name: 'زازان', image: '/images/' + encodeURIComponent('خمن الشخصية') + '/' + encodeURIComponent('Zazan.png') },
      ],
    },
    4: {
      question: 'الحروف المتقاطعة',
      hint: 'قدرة',
      answer: 'مينازوكي',
      initialLetterCell: 4, // Reserve the first answer slot until cell 5 reveals م.
      answerDetail: 'بانكاي أوناهانا',
      crossword: [
        null, null, 'ك',
        null, 'م', 'و',
        'ن', 'ي', null,
        null, 'ز', null,
        'ي', null, 'ا',
      ],
    },
  },
};
const TEAM_STORAGE_KEY = 'challenge-x:team-section:v1';

function readTeamData() {
  const defaults = { names: teams.map(team => team.name), scores: ['0', '0'], used: {}, swapped: false };
  try {
    const stored = JSON.parse(localStorage.getItem(TEAM_STORAGE_KEY) || 'null');
    if (stored?.used) {
      for (let i = 0; i < 5; i++) {
        const oldKey = 'ون فول ال:' + i;
        const newKey = 'ون فور ال:' + i;
        if (stored.used[oldKey] && !stored.used[newKey]) stored.used[newKey] = stored.used[oldKey];
        const oldMemoryKey = 'خمن الشخصية:' + i;
        const newMemoryKey = 'الذاكرة:' + i;
        if (stored.used[oldMemoryKey] && !stored.used[newMemoryKey]) stored.used[newMemoryKey] = stored.used[oldMemoryKey];
      }
    }
    if (!stored || typeof stored !== 'object') return defaults;
    return {
      swapped: stored.swapped === true,
      names: teams.map((team, index) => {
        const name = stored.names?.[index];
        return typeof name === 'string' && name.trim() && !['حسين&مهند', 'علي&يحيى', 'الفريق 1', 'الفريق 2'].includes(name.trim())
          ? name : defaultTeamName(index, stored.swapped === true);
      }),
      scores: teams.map((_, index) => Number.isFinite(Number(stored.scores?.[index])) ? String(stored.scores[index]) : '0'),
      used: Object.fromEntries(teamCategories.flatMap(category => teamValuesFor(category).map((_, index) => category + ':' + index))
        .filter(key => stored.used?.[key] === 'answered' || stored.used?.[key] === 'unanswered')
        .map(key => [key, stored.used[key]])),
    };
  } catch { return defaults; }
}
function saveTeamData(data) {
  try { localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(data)); } catch { /* Keep in-memory data when storage is unavailable. */ }
}
function splitTeamScores(scores, swapped = false) {
  return cards.map(card => {
    const teamIndex = teams.findIndex((_, index) => membersForTeam(index, swapped).includes(card.name));
    const points = Number(scores[teamIndex]);
    return String(teamIndex < 0 || !Number.isFinite(points) ? 0 : points / 2);
  });
}

// Mount a fresh typewriter animation each time the dialogue opens.
const hamyDialogueLines = [
  'أتساءل، أي نوع من الكتب سيبقى بعد موت رجل مثلك؟',
  'هاها، هيا يا زعيم المافيا، واجهني وراهن على حياتك',
].map(line => Array.from(line));

const moriDialogueLines = [
  'ها، يا لكِ من امرأة عدائية!',
  'هاميتس ميسيتا، تعلمين أنني لن أسمح لكِ بالخروج من هنا على قيد الحياة',
].map(line => Array.from(line));

// Restore the original fast character-by-character typewriter.
// Detect the sentence boundary from the recording's quiet gap, without playing it.
const dialogueCueCache = new Map();
function findDialogueSecondLineCue(url, expectedFraction) {
  if (dialogueCueCache.has(url)) return dialogueCueCache.get(url);
  const pending = (async () => {
    const Decoder = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Decoder) return null;
    const response = await fetch(url);
    if (!response.ok) return null;
    const context = new Decoder(1, 1, 22050);
    const decoded = await context.decodeAudioData(await response.arrayBuffer());
    const samples = decoded.getChannelData(0);
    const frameSize = Math.max(1, Math.round(decoded.sampleRate * 0.02));
    const levels = [];
    for (let offset = 0; offset + frameSize <= samples.length; offset += frameSize) {
      let power = 0;
      for (let i = offset; i < offset + frameSize; i++) power += samples[i] * samples[i];
      levels.push(Math.sqrt(power / frameSize));
    }
    const peak = Math.max(...levels);
    if (!(peak > 0)) return null;
    const threshold = Math.max(0.0015, peak * 0.045);
    const candidates = [];
    let quietStart = -1;
    for (let i = 0; i < levels.length; i++) {
      if (levels[i] < threshold) {
        if (quietStart < 0) quietStart = i;
      } else if (quietStart >= 0) {
        const gap = (i - quietStart) * 0.02;
        const onset = i * 0.02;
        const fraction = onset / decoded.duration;
        if (gap >= 0.14 && fraction >= Math.max(0.24, expectedFraction - 0.24) && fraction <= Math.min(0.82, expectedFraction + 0.24)) {
          const score = Math.min(gap, 1.2) - Math.abs(fraction - expectedFraction) * 1.6;
          candidates.push({ onset, score });
        }
        quietStart = -1;
      }
    }
    candidates.sort((a, b) => b.score - a.score);
    return candidates[0]?.onset ?? null;
  })().catch(() => null);
  dialogueCueCache.set(url, pending);
  return pending;
}

function HamyTypewriter({ lines = hamyDialogueLines, audioRef, audioFailed = false, secondLineCue, onComplete }) {
  const firstLength = lines[0].length;
  const secondLength = lines[1].length;
  const expectedFraction = (firstLength + 4) / (firstLength + secondLength + 8);
  const [counts, setCounts] = useState([0, 0]);
  const cueRef = useRef(secondLineCue);
  useEffect(() => { cueRef.current = secondLineCue; }, [secondLineCue]);
  useEffect(() => {
    const startTime = performance.now();
    const audio = audioRef?.current;
    let frame;
    let secondStart = null;
    let lastFirst = 0;
    let lastSecond = 0;
    function tick() {
      const fallback = audioFailed || !audio || !!audio.error;
      const elapsed = fallback ? (performance.now() - startTime) / 1000 : audio.currentTime;
      const duration = audio?.duration;
      const validDuration = Number.isFinite(duration) && duration > 0;
      const estimatedCue = validDuration ? duration * expectedFraction : Infinity;
      const cue = fallback ? firstLength * 0.045 + 0.36
        : cueRef.current ?? estimatedCue;
      const finished = !fallback && !!audio?.ended;
      if (secondStart === null && (elapsed >= cue || finished)) secondStart = elapsed;
      const first = secondStart !== null ? firstLength : Math.min(firstLength, Math.floor(Math.max(0, elapsed) / 0.045));
      const second = secondStart === null ? 0
        : Math.min(secondLength, 1 + Math.floor(Math.max(0, elapsed - secondStart) / 0.045));
      // After the audio finishes, keep the fast typing effect instead of freezing the last line.
      const finalSecond = finished && secondStart !== null
        ? Math.min(secondLength, Math.max(second, lastSecond + 1)) : second;
      if (first !== lastFirst || finalSecond !== lastSecond) {
        lastFirst = first;
        lastSecond = finalSecond;
        setCounts([first, finalSecond]);
      }
      if (first === firstLength && finalSecond === secondLength) {
        onComplete?.(true);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    }
    tick();
    return () => window.cancelAnimationFrame(frame);
  }, [audioRef, audioFailed, firstLength, secondLength, expectedFraction, onComplete]);
  return (
    <div aria-label={lines.map(line => line.join('')).join(' ')}>
      {lines.map((line, index) => (
        <p key={index} aria-hidden="true" style={{ display: 'grid', marginTop: index === 0 ? 0 : 8 }}>
          <span style={{ gridArea: '1 / 1', visibility: 'hidden' }}>{line.join('')}</span>
          <span style={{ gridArea: '1 / 1', alignSelf: 'start' }}>{line.slice(0, counts[index]).join('')}</span>
        </p>
      ))}
    </div>
  );
}

function TeamSection({ onContinue, onSkipVideo }) {
  const [data, setData] = useState(readTeamData);
  const [active, setActive] = useState(null);
  const [hamyDialogue, setHamyDialogue] = useState(false);
  const [moriReply, setMoriReply] = useState(false);
  const [hamyTextDone, setHamyTextDone] = useState(false);
  const [hamyAudioDone, setHamyAudioDone] = useState(false);
  const [hamyVoiceFailed, setHamyVoiceFailed] = useState(false);
  const [moriVoiceFailed, setMoriVoiceFailed] = useState(false);
  const hamyAudioRef = useRef(null);
  const moriAudioRef = useRef(null);
  const dialogueSession = useRef(0);
  const [sentenceCues, setSentenceCues] = useState([undefined, undefined]);
  useEffect(() => {
    let live = true;
    const expected = lines => (lines[0].length + 4) / (lines[0].length + lines[1].length + 8);
    Promise.all([
      findDialogueSecondLineCue(hamyVoiceUrl, expected(hamyDialogueLines)),
      findDialogueSecondLineCue(moriVoiceUrl, expected(moriDialogueLines)),
    ]).then(cues => { if (live) setSentenceCues(cues); });
    return () => { live = false; };
  }, []);
  function stopDialogueAudio() {
    for (const audio of [hamyAudioRef.current, moriAudioRef.current]) {
      if (!audio) continue;
      audio.pause();
      try { audio.currentTime = 0; } catch {}
    }
  }
  function closeDialogue() {
    dialogueSession.current += 1;
    stopDialogueAudio();
    setHamyDialogue(false);
    setMoriReply(false);
    setHamyTextDone(false);
    setHamyAudioDone(false);
    setHamyVoiceFailed(false);
    setMoriVoiceFailed(false);
  }
  function toggleDialogue() {
    if (hamyDialogue) { closeDialogue(); return; }
    stopDialogueAudio();
    const session = ++dialogueSession.current;
    setMoriReply(false);
    setHamyTextDone(false);
    setHamyAudioDone(false);
    setHamyVoiceFailed(false);
    setMoriVoiceFailed(false);
    setHamyDialogue(true);
    const audio = hamyAudioRef.current;
    if (!audio) { setHamyVoiceFailed(true); setHamyAudioDone(true); return; }
    // Begin playback inside the opening click to satisfy browser autoplay rules.
    audio.play().catch(() => {
      if (dialogueSession.current === session) { setHamyVoiceFailed(true); setHamyAudioDone(true); }
    });
  }
  useEffect(() => {
    if (!hamyDialogue || !hamyTextDone || !hamyAudioDone || moriReply) return;
    const timer = window.setTimeout(() => {
      setMoriReply(true);
      const session = dialogueSession.current;
      const reply = moriAudioRef.current;
      if (!reply) setMoriVoiceFailed(true);
      else reply.play().catch(() => { if (dialogueSession.current === session) setMoriVoiceFailed(true); });
    }, 200);
    return () => window.clearTimeout(timer);
  }, [hamyDialogue, hamyTextDone, hamyAudioDone, moriReply]);
  useEffect(() => {
    const audioElements = [hamyAudioRef.current, moriAudioRef.current];
    return () => {
      dialogueSession.current += 1;
      for (const audio of audioElements) {
        if (!audio) continue;
        audio.pause();
        try { audio.currentTime = 0; } catch {}
      }
    };
  }, []);
  const { names, scores, used, swapped } = data;
  const displayNames = teams.map((team, index) => names[index].trim() || defaultTeamName(index, swapped));
  const total = teamCategories.reduce((sum, category) => sum + teamValuesFor(category).length, 0);
  const completed = Object.keys(used).length;
  useEffect(() => { saveTeamData(data); }, [data]);
  function openQuestion(category, index) {
    const key = category + ':' + index;
    if (active || used[key] || teamValuesFor(category)[index] === undefined) return;
    closeDialogue();
    setActive({ image: category, name: category, index, points: teamValuesFor(category)[index],
      color: '#fff', alternateMode: false, teamEntry: teamQuestionBank[category]?.[index], teamKey: key });
  }
  function resolveQuestion(correct, expected, teamIndex) {
    if (!active || active !== expected || (correct && teamIndex !== 0 && teamIndex !== 1)) return;
    setData(previous => {
      if (previous.used[active.teamKey]) return previous;
      return { ...previous,
        scores: previous.scores.map((score, index) => correct && index === teamIndex
          ? String((Number(score) || 0) + active.points) : score),
        used: { ...previous.used, [active.teamKey]: correct ? 'answered' : 'unanswered' } };
    });
    setActive(null);
  }
  function resetTeamData() {
    if (!window.confirm('هل تريد استعادة البيانات الافتراضية؟ سيتم تصفير النقاط وإتاحة جميع الأسئلة من جديد.')) return;
    const defaults = { names: teams.map(team => team.name), scores: ['0', '0'], used: {}, swapped: false };
    setActive(null);
    closeDialogue();
    setData(defaults);
    saveTeamData(defaults);
  }
  function continueToIndividual(skipVideo = false) {
    closeDialogue();
    const finalData = { ...data, names: displayNames, scores: scores.map(score => String(Number.isFinite(Number(score)) ? Number(score) : 0)) };
    saveTeamData(finalData);
    if (skipVideo) onSkipVideo(finalData);
    else onContinue(finalData);
  }
  return (
    <>
      <main className="team-section" dir="rtl" aria-hidden={active ? true : undefined}
        onKeyDown={event => { if (event.key === 'Escape' && hamyDialogue) closeDialogue(); }}>
        <audio ref={hamyAudioRef} src={hamyVoiceUrl} preload="auto" hidden
          onEnded={() => setHamyAudioDone(true)} onError={() => { setHamyVoiceFailed(true); setHamyAudioDone(true); }} />
        <audio ref={moriAudioRef} src={moriVoiceUrl} preload="auto" hidden onError={() => setMoriVoiceFailed(true)} />
        {hamyDialogue && !active && (
          <button type="button" aria-label="إغلاق المحادثة" data-hamy-dialogue="true" onClick={closeDialogue}
            style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 14, background: 'rgba(0, 0, 0, 0.7)', border: 0, padding: 0, cursor: 'default' }} />
        )}
        {hamyDialogue && !active && (
          <aside data-hamy-dialogue="true" role="region" aria-label="حوار هاميتس ميسيتا"
            style={{ position: 'fixed', zIndex: 15, top: '34%', left: '50%', transform: 'translate(-50%, -50%)', width: 'min(960px, 92vw)', display: 'flex', alignItems: 'center', gap: 'clamp(8px, 1.5vw, 24px)', direction: 'rtl', pointerEvents: 'auto' }}>
            <div style={{ flex: '0 0 auto', position: 'relative', width: 'clamp(76px, 10vw, 156px)', aspectRatio: '1', borderRadius: '50%', border: '3px solid #B39A63', padding: 4, background: '#17212C', boxShadow: '0 0 0 2px #10141A', overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
              <span aria-hidden="true" style={{ color: '#B39A63', fontSize: 32 }}>هـ</span>
              <img src={'/images/' + encodeURIComponent('هاميتس.png')} alt="هاميتس ميسيتا"
                onError={event => { event.currentTarget.style.display = 'none'; }}
                style={{ position: 'absolute', inset: 4, width: 'calc(100% - 8px)', height: 'calc(100% - 8px)', borderRadius: '50%', objectFit: 'cover', objectPosition: 'center' }} />
            </div>
            <div style={{ flex: '1 1 0', minWidth: 0, position: 'relative', border: '2px solid #B39A63', borderRadius: 6, overflow: 'hidden', background: '#F0EBDF', color: '#181B20', boxShadow: '0 0 0 3px #222831, 0 5px 20px rgba(0,0,0,.4)', fontFamily: 'Lalezar, sans-serif' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, background: '#18212C', borderBottom: '2px solid #B39A63', color: '#D8C18B', padding: '7px 20px', borderRadius: '3px 3px 0 0', fontSize: 'clamp(18px, 1.8vw, 30px)', lineHeight: 1.3 }}>
                <span>هاميتس ميسيتا</span>
              </div>
              <div style={{ padding: 'clamp(12px, 1.5vw, 24px)', fontSize: 'clamp(18px, 1.8vw, 30px)', lineHeight: 1.55, textAlign: 'right' }}>
                <HamyTypewriter audioRef={hamyAudioRef} audioFailed={hamyVoiceFailed} secondLineCue={sentenceCues[0]} onComplete={setHamyTextDone} />
              </div>
            </div>
          </aside>
        )}
        {hamyDialogue && !active && moriReply && (
          <aside data-hamy-dialogue="true" role="region" aria-label="رد موري أوغاي"
            style={{ position: 'fixed', zIndex: 15, top: '65%', left: '50%', transform: 'translate(-50%, -50%)', width: 'min(960px, 92vw)', display: 'flex', alignItems: 'center', gap: 'clamp(8px, 1.5vw, 24px)', direction: 'rtl', pointerEvents: 'auto' }}>
            <div style={{ flex: '0 0 auto', position: 'relative', width: 'clamp(76px, 10vw, 156px)', aspectRatio: '1', borderRadius: '50%', border: '3px solid #B39A63', padding: 4, background: '#17212C', boxShadow: '0 0 0 2px #10141A', overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
              <span aria-hidden="true" style={{ color: '#B39A63', fontSize: 32 }}>م</span>
              <img src={'/images/' + encodeURIComponent('موري.png')} alt="موري"
                onError={event => { event.currentTarget.style.display = 'none'; }}
                style={{ position: 'absolute', inset: 4, width: 'calc(100% - 8px)', height: 'calc(100% - 8px)', borderRadius: '50%', objectFit: 'cover', objectPosition: 'center', transform: 'scale(1.22)' }} />
            </div>
            <div dir="rtl" style={{ flex: '1 1 0', minWidth: 0, position: 'relative', border: '2px solid #B39A63', borderRadius: 6, overflow: 'hidden', background: '#F0EBDF', color: '#181B20', boxShadow: '0 0 0 3px #222831, 0 5px 20px rgba(0,0,0,.4)', fontFamily: 'Lalezar, sans-serif' }}>
              <div style={{ background: '#18212C', borderBottom: '2px solid #B39A63', color: '#D8C18B', padding: '7px 20px', borderRadius: '3px 3px 0 0', fontSize: 'clamp(18px, 1.8vw, 30px)', lineHeight: 1.3 }}>
                <span>موري أوغاي</span>
              </div>
              <div style={{ padding: 'clamp(12px, 1.5vw, 24px)', fontSize: 'clamp(18px, 1.8vw, 30px)', lineHeight: 1.55, textAlign: 'right' }}>
                <HamyTypewriter lines={moriDialogueLines} audioRef={moriAudioRef} audioFailed={moriVoiceFailed} secondLineCue={sentenceCues[1]} />
              </div>
            </div>
          </aside>
        )}
        <header className="team-section-header">
          <div className="team-scoreboard" style={{ position: 'relative' }}>
            <input type="checkbox" className="team-swap-checkbox" aria-label="عكس توزيع الفريقين" title="عكس توزيع الفريقين" checked={swapped === true} disabled={!!active}
              onChange={event => {
                const checked = event.target.checked;
                setData(previous => ({ ...previous, swapped: checked }));
              }}
              style={{ position: 'absolute', left: '50%', top: '22%', transform: 'translate(-50%, -50%)', width: '20px', height: '20px', margin: 0, accentColor: '#B39A63', cursor: 'pointer', zIndex: 2 }} />
            <button type="button" onClick={resetTeamData} disabled={!!active} className="team-reset-button" style={{ position: 'absolute', left: '50%', top: '65%', transform: 'translate(-50%, -50%)', zIndex: 2, whiteSpace: 'nowrap', background: 'rgba(0,0,0,.55)', border: '1px solid #B39A63', borderRadius: '5px', padding: '4px 10px', color: '#fff', font: '400 16px Lalezar, sans-serif', cursor: 'pointer' }}>استعادة البيانات</button>
            <button type="button" aria-label="تشغيل محادثة هاميتس وموري" aria-expanded={hamyDialogue} disabled={!!active || hamyDialogue}
              onClick={toggleDialogue}
              style={{ position: 'absolute', left: '50%', top: 'calc(65% + 20px)', transform: 'translateX(-50%)', width: '110px', height: '28px', zIndex: 3, opacity: 0, background: 'transparent', border: 0, padding: 0, cursor: 'default' }} />

            {teams.map((team, index) => (
              <section className="team-score-card" key={team.id} style={{ '--team-color': team.color }}>
                <input type="text" className="team-name-input" aria-label={'اسم ' + team.name}
                  placeholder={defaultTeamName(index, swapped)} value={names[index]} maxLength={40}
                  onChange={event => {
                    const value = event.target.value;
                    setData(previous => ({ ...previous, names: previous.names.map((name, i) => i === index ? value : name) }));
                  }}
                  onBlur={() => setData(previous => ({ ...previous, names: previous.names.map((name, i) => i === index ? name.trim() || defaultTeamName(index, previous.swapped) : name) }))} />
                <input type="text" inputMode="numeric" lang="en-US" dir="ltr" className="team-score-input" aria-label={'نقاط ' + displayNames[index]}
                  value={scores[index]} onChange={event => {
                    const value = event.target.value.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) - (digit.charCodeAt(0) >= 0x06F0 ? 0x06F0 : 0x0660)));
                    if (!/^-?\d*$/.test(value)) return;
                    setData(previous => ({ ...previous, scores: previous.scores.map((score, i) => i === index ? value : score) }));
                  }} />
              </section>
            ))}
          </div>
        </header>
        <div className="team-category-board">
          {teamCategories.map(category => (
            <section key={category} className="team-category">
              <h2>{category}</h2>
              <div className="team-question-grid">
                {teamValuesFor(category).length === 4 && (
                  <button type="button" className="team-question-tile team-question-tile--unavailable"
                    style={{ gridRow: 1 }} disabled aria-label={category + ' - غير متوفر'} dir="rtl">غير متوفر</button>
                )}
                {teamValuesFor(category).map((points, index) => {
                  const status = used[category + ':' + index];
                  return <button key={index} type="button"
                    className={'team-question-tile' + (status ? ' team-question-tile--used' : '')}
                    disabled={!!active || !!status} lang="en-US" dir="ltr" style={{ gridRow: 5 - index, fontFamily: 'Arial, sans-serif', fontWeight: 700 }}
                    aria-label={category + ' - ' + points + ' نقطة - الخانة ' + (index + 1)}
                    onClick={() => openQuestion(category, index)}>{points}</button>;
                })}
              </div>
            </section>
          ))}
        </div>
        <footer className="team-section-footer">
          <span role="status">{completed === total ? 'انتهت أسئلة القسم الأول' : null}</span>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
            <button type="button" className="team-continue" onClick={() => continueToIndividual(false)}>النهاية</button>
            <button type="button" className="team-continue" onClick={() => continueToIndividual(true)}>تخطي الفيديو</button>
          </div>
        </footer>
      </main>
      {active && <QuestionScreen key={active.teamKey} question={active}
        teamNames={displayNames} onClose={() => setActive(null)} onResolve={resolveQuestion} />}
    </>
  );
}

// Both transition files are downloaded locally before the development server starts.
const twistVideoUrl = '/media-cache/' + twistAsset.video.cacheFile;
const twistAudioUrl = '/media-cache/' + twistAsset.audio.cacheFile;
const TWIST_AUDIO_LEAD = 2;
const TWIST_TRANSITION_AT = 60;
const TWIST_SYNC_TOLERANCE = 0.25;

function musicPosition(elapsed, duration) {
  if (!Number.isFinite(duration) || duration <= 0) return Math.max(0, elapsed);
  return ((elapsed % duration) + duration) % duration;
}

function setMediaTime(media, time) {
  if (!media || !Number.isFinite(time)) return;
  try {
    const bounded = Number.isFinite(media.duration)
      ? Math.min(media.duration, Math.max(0, time)) : Math.max(0, time);
    if (Math.abs(media.currentTime - bounded) > 0.025) media.currentTime = bounded;
  } catch { /* The next synchronization tick will try again when metadata is available. */ }
}

function alignTwistMusic(audio, elapsed, force = false) {
  if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
  const target = musicPosition(elapsed, audio.duration);
  const difference = Math.abs(audio.currentTime - target);
  const drift = Math.min(difference, Math.max(0, audio.duration - difference));
  if (drift > (force ? 0.025 : TWIST_SYNC_TOLERANCE)) setMediaTime(audio, target);
}

function App() {
  const [teamResult, setTeamResult] = useState(null);
  const [skipIntro, setSkipIntro] = useState(false);
  const [twistState, setTwistState] = useState('idle');
  const [twistStalled, setTwistStalled] = useState(false);
  const [twistVideoStarted, setTwistVideoStarted] = useState(false);
  const isFullscreen = useVideoFullscreen();
  const twistUserPausedRef = useRef(false);
  const twistVideoStartedRef = useRef(false);
  const twistTailRef = useRef(null);
  const twistPlayBlockedRef = useRef(false);
  const playRequests = useRef(new Set());
  const twistRef = useRef(null);
  const twistAudioRef = useRef(null);
  const pendingResult = useRef(null);

  function markVideoStarted(started) {
    twistVideoStartedRef.current = started;
    setTwistVideoStarted(started);
  }

  function pausePair() {
    twistRef.current?.pause();
    twistAudioRef.current?.pause();
  }

  function playMedia(media) {
    if (!media || !media.paused || twistPlayBlockedRef.current || playRequests.current.has(media)) return;
    playRequests.current.add(media);
    media.play().catch(error => {
      if (error?.name === 'AbortError' || !pendingResult.current || twistUserPausedRef.current) return;
      twistPlayBlockedRef.current = true;
      setTwistStalled(true);
    }).finally(() => playRequests.current.delete(media));
  }

  function failTwist() {
    if (!pendingResult.current) return;
    twistPlayBlockedRef.current = true;
    pausePair();
    setTwistStalled(false);
    setTwistState('failed');
  }

  const finishTwist = React.useCallback((continueMusic) => {
    const result = pendingResult.current;
    if (!result) return;
    pendingResult.current = null;
    twistUserPausedRef.current = false;
    twistPlayBlockedRef.current = false;
    setTwistStalled(false);
    twistRef.current?.pause();
    const music = twistAudioRef.current;
    if (continueMusic && music) {
      music.loop = true;
      if (music.paused) music.play().catch(() => {});
    } else {
      music?.pause();
    }
    setTeamResult(result);
    setTwistState(continueMusic ? 'music' : 'done');
  }, []);

  function skipTwist(result) {
    setSkipIntro(true);
    pendingResult.current = result;
    finishTwist(false);
  }

  function startTwist(result) {
    if (pendingResult.current) return;
    pendingResult.current = result;
    twistUserPausedRef.current = false;
    twistPlayBlockedRef.current = false;
    twistTailRef.current = null;
    markVideoStarted(false);
    setTwistStalled(false);
    const video = twistRef.current;
    const audio = twistAudioRef.current;
    if (!video || !audio || video.error || audio.error) {
      failTwist();
      return;
    }
    pausePair();
    setMediaTime(video, 0);
    setMediaTime(audio, 0);
    video.loop = false;
    // The MP4's own sound stays at its original volume; only the MP3 responds to volume keys.
    audio.loop = true;
    audio.muted = false;
    setTwistState('video');
    // Music begins directly from the user's click. Video waits for two seconds of actual music playback.
    playMedia(audio);
  }

  function retryTwist() {
    twistPlayBlockedRef.current = false;
    twistUserPausedRef.current = false;
    setTwistStalled(false);
    if (twistVideoStartedRef.current && !twistTailRef.current) {
      const video = twistRef.current;
      alignTwistMusic(twistAudioRef.current, (video?.currentTime || 0) + TWIST_AUDIO_LEAD, true);
      playMedia(video);
    }
    playMedia(twistAudioRef.current);
  }

  function seekPair(delta) {
    const video = twistRef.current;
    const audio = twistAudioRef.current;
    if (!video || !audio) return;
    const current = twistVideoStartedRef.current ? (twistTailRef.current?.elapsed ?? video.currentTime) + TWIST_AUDIO_LEAD : audio.currentTime;
    const target = Math.max(0, Math.min(TWIST_TRANSITION_AT + TWIST_AUDIO_LEAD, current + delta));
    pausePair();
    twistPlayBlockedRef.current = false;
    twistTailRef.current = null;
    if (target < TWIST_AUDIO_LEAD) {
      markVideoStarted(false);
      setMediaTime(video, 0);
    } else {
      markVideoStarted(true);
      const position = target - TWIST_AUDIO_LEAD;
      setMediaTime(video, position);
      if (Number.isFinite(video.duration) && position >= video.duration && position < TWIST_TRANSITION_AT) {
        twistTailRef.current = { elapsed: position, audioTime: musicPosition(target, audio.duration) };
      }
    }
    alignTwistMusic(audio, target, true);
    setTwistStalled(false);
    if (target >= TWIST_TRANSITION_AT + TWIST_AUDIO_LEAD) finishTwist(true);
  }

  useEffect(() => {
    if (twistState !== 'video' && twistState !== 'music') return;
    function handleTwistKey(event) {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      if (event.target instanceof HTMLElement &&
          (event.target.isContentEditable || event.target.closest('input, textarea, select'))) return;
      const audio = twistAudioRef.current;
      if (!audio) return;
      const key = event.code === 'Space' ? ' ' : event.key;
      if (key?.toLowerCase() === 'm' || key === 'ArrowUp' || key === 'ArrowDown') {
        event.preventDefault();
        event.stopPropagation();
        if (key?.toLowerCase() === 'm') {
          if (!event.repeat) audio.muted = !audio.muted;
        } else {
          const step = key === 'ArrowUp' ? 0.1 : -0.1;
          audio.volume = Math.max(0, Math.min(1, Math.round((audio.volume + step) * 10) / 10));
          if (key === 'ArrowUp') audio.muted = false;
        }
        return;
      }
      // Once the video is over, the music keeps playing without hijacking the board's other keys.
      if (twistState !== 'video') return;
      if (!['Escape', ' ', 'ArrowRight', 'ArrowLeft'].includes(key)) return;
      event.preventDefault();
      event.stopPropagation();
      if (key === 'Escape') {
        if (!event.repeat) finishTwist(false);
      } else if (key === ' ') {
        if (event.repeat) return;
        if (twistUserPausedRef.current) retryTwist();
        else {
          twistUserPausedRef.current = true;
          pausePair();
          setTwistStalled(false);
        }
      } else {
        seekPair(key === 'ArrowRight' ? 5 : -5);
      }
    }
    window.addEventListener('keydown', handleTwistKey, true);
    return () => window.removeEventListener('keydown', handleTwistKey, true);
  }, [twistState, finishTwist]);

  // Music is the clock for the opening two seconds. Video is the clock afterward.
  // If either file buffers, the other is paused too, then both resume in sync.
  useEffect(() => {
    if (twistState !== 'video') return;
    let lastTime = -1;
    let lastProgress = performance.now();
    const timer = window.setInterval(() => {
      if (!pendingResult.current) return;
      const video = twistRef.current;
      const audio = twistAudioRef.current;
      if (!video || !audio) return;
      if (video.error || audio.error) {
        failTwist();
        return;
      }
      if (twistVideoStartedRef.current && !video.seeking && video.currentTime >= TWIST_TRANSITION_AT) {
        finishTwist(true);
        return;
      }
      // If a source video is shorter than the allotted 60 seconds, keep its last frame
      // and advance the remaining time with the music instead of transitioning early.
      if (twistVideoStartedRef.current && ((video.ended && !video.seeking) || twistTailRef.current)) {
        const tail = twistTailRef.current || (twistTailRef.current = { elapsed: video.currentTime, audioTime: audio.currentTime });
        const current = audio.currentTime;
        let delta = current - tail.audioTime;
        if (delta < -0.1 && Number.isFinite(audio.duration)) delta += audio.duration;
        tail.audioTime = current;
        if (!twistUserPausedRef.current && !audio.seeking && !twistPlayBlockedRef.current) {
          tail.elapsed += Math.max(0, delta);
          if (tail.elapsed >= TWIST_TRANSITION_AT) {
            finishTwist(true);
            return;
          }
          playMedia(audio);
        }
        return;
      }
      if (twistUserPausedRef.current) {
        lastProgress = performance.now();
        return;
      }
      if (twistPlayBlockedRef.current) return;

      if (!twistVideoStartedRef.current) {
        if (audio.currentTime < TWIST_AUDIO_LEAD) {
          playMedia(audio);
        } else if (video.readyState < 2 || video.seeking || audio.readyState < 2 || audio.seeking) {
          // Hold at the lead-in boundary until both media are ready.
          audio.pause();
          alignTwistMusic(audio, TWIST_AUDIO_LEAD, true);
        } else {
          setMediaTime(video, 0);
          alignTwistMusic(audio, TWIST_AUDIO_LEAD, true);
          markVideoStarted(true);
          playMedia(video);
          playMedia(audio);
        }
      } else if (video.readyState < 2 || audio.readyState < 2 || video.seeking || audio.seeking) {
        pausePair();
      } else {
        alignTwistMusic(audio, video.currentTime + TWIST_AUDIO_LEAD);
        playMedia(video);
        playMedia(audio);
      }

      const progress = twistVideoStartedRef.current ? video.currentTime + TWIST_AUDIO_LEAD : audio.currentTime;
      if (Math.abs(progress - lastTime) > 0.02) {
        lastTime = progress;
        lastProgress = performance.now();
        setTwistStalled(false);
      } else if (performance.now() - lastProgress >= 8000) {
        setTwistStalled(true);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [twistState, finishTwist]);

  useEffect(() => {
    if (twistState !== 'done') return;
    pausePair();
  }, [twistState]);

  const stopTwistMusic = React.useCallback(() => {
    twistAudioRef.current?.pause();
    setTwistState('done');
  }, []);

  const showingTwist = twistState === 'video';
  return (
    <>
      {teamResult !== null
        ? <IndividualSection initialScores={splitTeamScores(teamResult.scores, teamResult.swapped)}
            teamResult={teamResult} onFirstQuestion={stopTwistMusic} skipIntro={skipIntro} />
        : twistState === 'idle' ? <TeamSection onContinue={startTwist} onSkipVideo={skipTwist} /> : null}
      {showingTwist && <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 999, background: '#000' }} />}
      <video ref={twistRef} src={twistVideoUrl} preload="auto" playsInline
        aria-label="المقطع الانتقالي" aria-hidden={!showingTwist || !twistVideoStarted}
        onEnded={() => { if (twistVideoStartedRef.current && (twistRef.current?.currentTime || 0) >= TWIST_TRANSITION_AT) finishTwist(true); }}
        onError={failTwist}
        style={showingTwist
          ? { position: 'fixed', inset: 0, zIndex: 1000, width: '100%', height: '100%', objectFit: 'contain', background: '#000',
              visibility: twistVideoStarted ? 'visible' : 'hidden', outline: 'none' }
          : { position: 'fixed', left: '-10px', top: 0, width: '1px', height: '1px', opacity: 0, pointerEvents: 'none' }} />
      <audio ref={twistAudioRef} src={twistAudioUrl} preload="auto" hidden onError={failTwist} />
      {showingTwist && !isFullscreen && (
        <button type="button" className="question-back" aria-label="إغلاق المقطع الانتقالي" title="إغلاق المقطع الانتقالي"
          style={{ position: 'fixed', zIndex: 1002, color: '#fff', borderColor: '#fff', background: 'rgba(0,0,0,.7)' }}
          onClick={() => finishTwist(false)}>×</button>
      )}
      {showingTwist && twistStalled && (
        <div dir="rtl" role="status" style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          zIndex: 1001, background: 'rgba(0,0,0,.85)', color: '#fff', padding: 16, borderRadius: 8,
          display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'Lalezar, sans-serif', fontSize: 20 }}>
          <span>جارٍ انتظار الفيديو والموسيقى</span>
          <button className="team-continue" type="button" onClick={retryTwist}>إعادة المحاولة</button>
          <button className="team-continue" type="button" onClick={() => finishTwist(false)}>متابعة إلى القسم الثاني</button>
        </div>
      )}
      {twistState === 'failed' && (
        <div dir="rtl" role="alert" style={{ position: 'fixed', inset: 0, zIndex: 1001, background: '#000',
          color: '#fff', display: 'grid', placeContent: 'center', gap: '20px', textAlign: 'center',
          fontFamily: 'Lalezar, sans-serif', fontSize: '24px' }}>
          <span>تعذر تشغيل الفيديو والموسيقى. تأكد من اكتمال تنزيل الملفين المحليين.</span>
          <button className="team-continue" type="button" onClick={() => finishTwist(false)}>متابعة إلى القسم الثاني</button>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
