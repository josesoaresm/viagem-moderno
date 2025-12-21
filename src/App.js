import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importando as páginas
import Home from './pages/Home';
import Brasilia from './pages/Brasilia';
import Ceara from './pages/Ceara';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rota para a página inicial */}
        <Route path="/" element={<Home />} />

        {/* Rota para a página de Brasília */}
        <Route path="/brasilia" element={<Brasilia />} />
        <Route path="/ceara" element={<Ceara />} />
        
        {/* Aqui você vai adicionar os próximos estados conforme formos criando */}
        {/* <Route path="/ceara" element={<Ceara />} /> */}
        
      </Routes>
    </Router>
  );
}

export default App;