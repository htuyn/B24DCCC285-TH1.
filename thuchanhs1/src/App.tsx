import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import GameRandom from "./Component/Bai1/GameRandom";
import TodoList from "./Component/Bai2/TodoList";
import Home from "./Component/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bai1" element={<GameRandom />} />
        <Route path="/bai2" element={<TodoList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
