import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

class Limite extends React.Component<React.PropsWithChildren, { fallo: boolean }> {
  state = { fallo: false };
  static getDerivedStateFromError() { return { fallo: true }; }
  componentDidCatch(error: Error) {
    window.dispatchEvent(new CustomEvent('mf-fallo', {detail: /webgl/i.test(error.message) ? 'grafica' : 'partida'}));
  }
  render() { return this.state.fallo ? <a href="/">Volver a MondeFan</a> : this.props.children; }
}
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <Limite><App /></Limite>
  </React.StrictMode>,
);
