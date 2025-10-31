import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { CreateSOP } from './components/sop/CreateSOP';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-base-100">
        <Sidebar />
        <main className="transition-all duration-300 ml-20 lg:ml-64">
          <div className="container mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/create-sop" element={<CreateSOP />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;