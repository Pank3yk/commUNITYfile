import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ResidentApp from './ResidentApp';
import AdminApp from './admin/AdminApp';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/*" element={<ResidentApp />} />
      </Routes>
    </BrowserRouter>
  );
}
