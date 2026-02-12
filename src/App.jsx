import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Timer from "./Timer";
import Stopwatch from "./Stopwatch";
import Counter from "./Counter";
import Todo from "./Todo";
import Calendar from "./Calendar";
import Api from "./Api";
import ApiDetail from "./ApiDetail";
// import "./Task";
import Formm from "./Form";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Api />} />
        <Route path="/product/:id" element={<ApiDetail />} />
        <Route path="/Form" element={<Formm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
