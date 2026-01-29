import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import GrandmaView from './components/GrandmaView';
import FamilyView from './components/FamilyView';
import { Heart } from 'lucide-react';

const Landing = () => (
  <div className="h-screen bg-warm-bg flex flex-col items-center justify-center p-4">
    <Heart className="w-20 h-20 text-primary mb-6 animate-bounce" />
    <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Abuela Connect</h1>
    <div className="grid gap-4 w-full max-w-sm">
      <Link to="/grandma" className="btn-large bg-secondary text-white text-center">
        Soy la Abuela
      </Link>
      <Link to="/family" className="btn-large bg-white text-secondary border-2 border-secondary text-center">
        Soy Familiar
      </Link>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/grandma" element={<GrandmaView />} />
        <Route path="/family" element={<FamilyView />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
