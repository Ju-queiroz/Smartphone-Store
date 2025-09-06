import { Link } from "react-router-dom";

export default function Aparelhos() {
  const aparelhos = [
    {
      id: 1,
      nome: "Smartphone X100",
      preco: "R$ 2.500,00",
      descricao:
        "Tela AMOLED de 6,7\" com taxa alta de atualização para rolagem fluida. Processador octa-core com 8GB de RAM e 128GB de armazenamento para apps e fotos. Câmera tripla com sensor principal de 64MP + modo noturno, bateria de longa duração com carregamento rápido e 5G/NFC para pagamentos por aproximação.",
      imagem: "/Smartphone X100.jpg"
    },
    {
      id: 2,
      nome: "Tablet Pro 10",
      preco: "R$ 1.800,00",
      descricao:
        "Tela de 10,4\" ideal para estudos, streaming e anotações com caneta (opcional). 6GB de RAM e 256GB de armazenamento para arquivos e aulas. Som estéreo, modo multi-janelas para dividir a tela, bateria de alta capacidade e opção de versão com conexão celular para usar fora do Wi-Fi.",
      imagem: "/Tablet Pro 10.png"
    },
    {
      id: 3,
      nome: "Smartphone Lite 5",
      preco: "R$ 1.200,00",
      descricao:
        "Pensado para o dia a dia: tela de 6,5\", 4GB de RAM e 64GB de armazenamento com expansão por microSD. Câmera dupla com sensor principal de 50MP e recursos de IA, bateria que dura o dia inteiro e desbloqueio por digital/rosto. Excelente custo-benefício para quem quer desempenho sem gastar muito.",
      imagem: "/Smartphone Lite 5.webp"
    },
    {
      id: 4,
      nome: "Tablet Kids",
      preco: "R$ 950,00",
      descricao:
        "Feito para crianças: capa emborrachada resistente a quedas, controle parental completo e apps educativos pré-instalados. Tela de 8\" com filtro de luz azul, som com limite de volume para proteger a audição e bateria que acompanha atividades e estudos ao longo do dia.",
      imagem: "/Tablet Kids.webp"
    },
    {
      id: 5,
      nome: "Smartphone Ultra 20",
      preco: "R$ 4.000,00",
      descricao:
        "Topo de linha para quem exige tudo: tela AMOLED de 6,8\" com 120Hz, 12GB de RAM e 512GB de armazenamento. Conjunto de câmeras avançado com estabilização óptica e zoom de longo alcance, gravação em 4K/8K, certificação de resistência à água e poeira, 5G, carregamento sem fio e som estéreo.",
      imagem: "/Smartphone Ultra 20.jpg"
    }
  ];

  return (
    <main>
      <h2>Nossos Aparelhos</h2>
      <div className="cards">
        {aparelhos.map((ap) => (
          <div className="card" key={ap.id}>
            <img src={ap.imagem} alt={ap.nome} />
            <p><strong>{ap.nome}</strong></p>
            <p>{ap.preco}</p>
            {/* Link para a página de detalhes */}
            <Link to={`/aparelho/${ap.id}`} className="btn">
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
