import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main>
      <h2>Erro 404 - Página não encontrada</h2>
      <p>Ops! O conteúdo que você procura não existe.</p>
      <Link to="/" className="btn">Voltar para Home</Link>
    </main>
  );
}
