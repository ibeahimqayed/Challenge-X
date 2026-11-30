import React from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
const images=['جوجوتسو كايسن','ناروتو شيبودن','هجوم العمالقة','هنتر'];
function App(){return <main className="opening">{images.map(name=><img key={name} src={'/images/'+encodeURIComponent(name+'.png')} alt={name} />)}</main>};
createRoot(document.getElementById('root')).render(<App/>);
