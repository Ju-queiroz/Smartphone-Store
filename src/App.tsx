

import { Routes, Route } from "react-router-dom";
import Home from "./router/Home";
import Aparelhos from "./router/Aparelhos";
import VisualizarAparelho from "./router/VisualizarAparelhos";
import NotFound from "./router/Error";
import Header from "./components/Menu";
import Footer from "./components/Rodape";

export default function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aparelhos" element={<Aparelhos />} />
        <Route path="/aparelho/:id" element={<VisualizarAparelho />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}