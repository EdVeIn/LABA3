import './App.css';
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PageLayout from "./layouts/PageLayout.js";
import Lab1 from "./pages/labs/Lab1.js";
import Lab2 from "./pages/labs/Lab2.js";
import Lab3 from "./pages/labs/Lab3.js";

export default function App() {
  return (
    <PageLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/labs/lab1" replace />} />
        <Route path="/labs/lab1" element={<Lab1 />} />
        <Route path="/labs/lab2" element={<Lab2 />} />
        <Route path="/labs/lab3" element={<Lab3 />} />
        <Route path="*" element={<div>Страница не найдена</div>} />
      </Routes>
    </PageLayout>
  );
}