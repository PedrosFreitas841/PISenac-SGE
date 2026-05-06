import { BrowserRouter, Routes, Route } from 'react-router';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Ordens from './components/Ordens';
import Clientes from './components/Clientes';
import Producao from './components/Producao';
import Componentes from './components/Componentes';
import Financeiro from './components/Financeiro';
import Relatorios from './components/Relatorios';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ordens" element={<Ordens />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/producao" element={<Producao />} />
          <Route path="/componentes" element={<Componentes />} />
          <Route path="/financeiro" element={<Financeiro />} />
          <Route path="/relatorios" element={<Relatorios />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
