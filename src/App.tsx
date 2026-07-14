import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from '@/pages/Dashboard';
import Points from '@/pages/Points';
import Books from '@/pages/Books';
import Plans from '@/pages/Plans';
import Mistakes from '@/pages/Mistakes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/points" element={<Points />} />
        <Route path="/books" element={<Books />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/mistakes" element={<Mistakes />} />
      </Routes>
    </BrowserRouter>
  );
}