export default function Home() {
  return (
    <main>
      <h2>Bem-vindo à Loja Tech</h2>

      <div className="cards">
        {/* Card 1 - Smartphone */}
        <div className="card">
          <img src="x100.jpg" alt="Promoção Smartphone" />
          <p><strong>Promoção Smartphone X100</strong></p>
          <p>De R$ 3.000 por R$ 2.500!</p>
          <a href="#" className="btn">Comprar agora</a>
        </div>

        {/* Card 2 - Tablet */}
        <div className="card">
          <img src="R.jpeg" alt="Promoção Tablet" />
          <p><strong>Promoção Tablet Pro 10</strong></p>
          <p>De R$ 2.200 por R$ 1.800!</p>
          <a href="#" className="btn">Comprar agora</a>
        </div>
      </div>
    </main>
  );
}


