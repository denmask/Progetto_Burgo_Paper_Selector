import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SelectorProvider } from './context/SelectorContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Selector from './pages/Selector';
import Risultati from './pages/Risultati';
import SchedaProdotto from './pages/SchedaProdotto';
import './styles/App.css';

function App() {
  return (
    <SelectorProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/selector" element={<Selector />} />
          <Route path="/risultati" element={<Risultati />} />
          <Route path="/carta/:id" element={<SchedaProdotto />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </SelectorProvider>
  );
}

export default App;