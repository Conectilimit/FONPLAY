const BANCO_DESENHOS = [
  {
    nome: "Abacaxi",
    dica: "Fruta tropical • Coroa de folhas",
    partes: [
      { tipo: "triangulo", x1: 175, y1: 125, x2: 200, y2: 72, x3: 225, y3: 125, cor: "#16a34a" },
      { tipo: "triangulo", x1: 155, y1: 132, x2: 178, y2: 88, x3: 196, y3: 132, cor: "#22c55e" },
      { tipo: "triangulo", x1: 204, y1: 132, x2: 222, y2: 88, x3: 245, y3: 132, cor: "#22c55e" },
      { tipo: "elipse", x: 200, y: 212, rx: 46, ry: 76, cor: "#eab308" },
      { tipo: "linha", x1: 165, y1: 170, x2: 235, y2: 250, cor: "#a16207", largura: 3 },
      { tipo: "linha", x1: 235, y1: 170, x2: 165, y2: 250, cor: "#a16207", largura: 3 }
    ]
  },
  {
    nome: "Melancia",
    dica: "Fruta • Casca verde e miolo vermelho",
    partes: [
      { tipo: "triangulo", x1: 110, y1: 145, x2: 290, y2: 145, x3: 200, y3: 280, cor: "#16a34a" },
      { tipo: "triangulo", x1: 126, y1: 155, x2: 274, y2: 155, x3: 200, y3: 264, cor: "#ef4444" },
      { tipo: "circulo", x: 175, y: 185, r: 4, cor: "#111827" },
      { tipo: "circulo", x: 205, y: 195, r: 4, cor: "#111827" },
      { tipo: "circulo", x: 225, y: 180, r: 4, cor: "#111827" },
      { tipo: "circulo", x: 195, y: 225, r: 4, cor: "#111827" }
    ]
  },
  {
    nome: "Banana",
    dica: "Fruta • Curva e amarela",
    partes: [
      { tipo: "elipse", x: 200, y: 195, rx: 72, ry: 24, cor: "#facc15" },
      { tipo: "elipse", x: 200, y: 178, rx: 66, ry: 16, cor: "#1b2232" },
      { tipo: "retangulo", x: 126, y: 176, largura: 14, altura: 14, cor: "#78350f" },
      { tipo: "circulo", x: 272, y: 185, r: 5, cor: "#451a03" }
    ]
  },
  {
    nome: "Maçã",
    dica: "Fruta • Vermelha com folhinha",
    partes: [
      { tipo: "circulo", x: 178, y: 210, r: 46, cor: "#dc2626" },
      { tipo: "circulo", x: 222, y: 210, r: 46, cor: "#dc2626" },
      { tipo: "linha", x1: 200, y1: 165, x2: 204, y2: 122, cor: "#78350f", largura: 7 },
      { tipo: "elipse", x: 228, y: 132, rx: 22, ry: 10, cor: "#22c55e" }
    ]
  },
  {
    nome: "Morango",
    dica: "Fruta • Vermelho com sementes",
    partes: [
      { tipo: "circulo", x: 174, y: 165, r: 28, cor: "#e11d48" },
      { tipo: "circulo", x: 226, y: 165, r: 28, cor: "#e11d48" },
      { tipo: "triangulo", x1: 148, y1: 175, x2: 252, y2: 175, x3: 200, y3: 292, cor: "#e11d48" },
      { tipo: "triangulo", x1: 165, y1: 138, x2: 200, y2: 158, x3: 235, y3: 138, cor: "#22c55e" },
      { tipo: "circulo", x: 182, y: 192, r: 3, cor: "#fde047" },
      { tipo: "circulo", x: 216, y: 196, r: 3, cor: "#fde047" },
      { tipo: "circulo", x: 200, y: 235, r: 3, cor: "#fde047" }
    ]
  },
  {
    nome: "Cenoura",
    dica: "Legume • Laranja e folha verde",
    partes: [
      { tipo: "triangulo", x1: 160, y1: 135, x2: 240, y2: 135, x3: 200, y3: 300, cor: "#f97316" },
      { tipo: "linha", x1: 182, y1: 168, x2: 205, y2: 175, cor: "#ea580c", largura: 3 },
      { tipo: "linha", x1: 192, y1: 215, x2: 214, y2: 222, cor: "#ea580c", largura: 3 },
      { tipo: "linha", x1: 200, y1: 135, x2: 180, y2: 92, cor: "#22c55e", largura: 7 },
      { tipo: "linha", x1: 200, y1: 135, x2: 205, y2: 86, cor: "#16a34a", largura: 7 },
      { tipo: "linha", x1: 200, y1: 135, x2: 228, y2: 96, cor: "#4ade80", largura: 7 }
    ]
  },
  {
    nome: "Bolo",
    dica: "Festa • Cobertura e vela",
    partes: [
      { tipo: "retangulo", x: 120, y: 210, largura: 160, altura: 78, cor: "#f472b6" },
      { tipo: "retangulo", x: 120, y: 196, largura: 160, altura: 22, cor: "#fdf2f8" },
      { tipo: "retangulo", x: 194, y: 145, largura: 12, altura: 52, cor: "#38bdf8" },
      { tipo: "elipse", x: 200, y: 132, rx: 9, ry: 15, cor: "#facc15" }
    ]
  },
  {
    nome: "Donut",
    dica: "Doce • Rosquinha com cobertura",
    partes: [
      { tipo: "circulo", x: 200, y: 200, r: 66, cor: "#d97706" },
      { tipo: "circulo", x: 200, y: 200, r: 54, cor: "#ec4899" },
      { tipo: "circulo", x: 200, y: 200, r: 22, cor: "#1b2232" },
      { tipo: "retangulo", x: 166, y: 156, largura: 12, altura: 5, cor: "#facc15" },
      { tipo: "retangulo", x: 222, y: 164, largura: 12, altura: 5, cor: "#38bdf8" },
      { tipo: "retangulo", x: 174, y: 238, largura: 12, altura: 5, cor: "#4ade80" }
    ]
  },
  {
    nome: "Café",
    dica: "Bebida • Xícara quente",
    partes: [
      { tipo: "elipse", x: 266, y: 212, rx: 22, ry: 28, cor: "#94a3b8" },
      { tipo: "elipse", x: 264, y: 212, rx: 13, ry: 18, cor: "#1b2232" },
      { tipo: "retangulo", x: 135, y: 175, largura: 126, altura: 88, cor: "#f8fafc" },
      { tipo: "elipse", x: 198, y: 175, rx: 63, ry: 16, cor: "#451a03" },
      { tipo: "retangulo", x: 112, y: 262, largura: 176, altura: 16, cor: "#cbd5e1" },
      { tipo: "linha", x1: 172, y1: 145, x2: 172, y2: 118, cor: "#e2e8f0", largura: 4 },
      { tipo: "linha", x1: 215, y1: 145, x2: 215, y2: 112, cor: "#e2e8f0", largura: 4 }
    ]
  },
  {
    nome: "Cachorro-Quente",
    dica: "Lanche • Pão e salsicha",
    partes: [
      { tipo: "elipse", x: 200, y: 205, rx: 88, ry: 34, cor: "#eab308" },
      { tipo: "retangulo", x: 116, y: 194, largura: 168, altura: 22, cor: "#dc2626" },
      { tipo: "linha", x1: 136, y1: 205, x2: 162, y2: 196, cor: "#facc15", largura: 4 },
      { tipo: "linha", x1: 162, y1: 196, x2: 192, y2: 214, cor: "#facc15", largura: 4 },
      { tipo: "linha", x1: 192, y1: 214, x2: 228, y2: 196, cor: "#facc15", largura: 4 },
      { tipo: "linha", x1: 228, y1: 196, x2: 262, y2: 206, cor: "#facc15", largura: 4 }
    ]
  },
  {
    nome: "Ovo",
    dica: "Alimento • Branco e oval",
    partes: [
      { tipo: "elipse", x: 200, y: 205, rx: 56, ry: 74, cor: "#f8fafc" },
      { tipo: "circulo", x: 202, y: 225, r: 22, cor: "#facc15" }
    ]
  },
  {
    nome: "Queijo",
    dica: "Laticínio • Fatia com furos",
    partes: [
      { tipo: "triangulo", x1: 115, y1: 255, x2: 235, y2: 135, x3: 295, y3: 255, cor: "#facc15" },
      { tipo: "circulo", x: 215, y: 220, r: 12, cor: "#ca8a04" },
      { tipo: "circulo", x: 252, y: 232, r: 8, cor: "#ca8a04" },
      { tipo: "circulo", x: 238, y: 186, r: 7, cor: "#ca8a04" }
    ]
  },
  {
    nome: "Pássaro Azul",
    dica: "Ave • Pena e canto",
    partes: [
      { tipo: "elipse", x: 202, y: 212, rx: 56, ry: 40, cor: "#2563eb" },
      { tipo: "circulo", x: 162, y: 182, r: 26, cor: "#3b82f6" },
      { tipo: "triangulo", x1: 136, y1: 178, x2: 108, y2: 188, x3: 136, y3: 196, cor: "#f59e0b" },
      { tipo: "circulo", x: 155, y: 176, r: 4, cor: "#111827" }
    ]
  },
  {
    nome: "Coruja",
    dica: "Ave noturna • Olhos grandes",
    partes: [
      { tipo: "elipse", x: 200, y: 215, rx: 54, ry: 72, cor: "#78350f" },
      { tipo: "circulo", x: 178, y: 180, r: 18, cor: "#fef3c7" },
      { tipo: "circulo", x: 222, y: 180, r: 18, cor: "#fef3c7" },
      { tipo: "circulo", x: 178, y: 180, r: 8, cor: "#111827" },
      { tipo: "circulo", x: 222, y: 180, r: 8, cor: "#111827" },
      { tipo: "triangulo", x1: 191, y1: 195, x2: 209, y2: 195, x3: 200, y3: 216, cor: "#f59e0b" }
    ]
  },
  {
    nome: "Pinguim",
    dica: "Gelo • Preto e branco",
    partes: [
      { tipo: "elipse", x: 200, y: 205, rx: 52, ry: 78, cor: "#0f172a" },
      { tipo: "elipse", x: 200, y: 220, rx: 34, ry: 54, cor: "#f8fafc" },
      { tipo: "circulo", x: 183, y: 164, r: 5, cor: "#ffffff" },
      { tipo: "circulo", x: 217, y: 164, r: 5, cor: "#ffffff" },
      { tipo: "triangulo", x1: 190, y1: 172, x2: 210, y2: 172, x3: 200, y3: 190, cor: "#f97316" },
      { tipo: "elipse", x: 176, y: 284, rx: 18, ry: 8, cor: "#f97316" },
      { tipo: "elipse", x: 224, y: 284, rx: 18, ry: 8, cor: "#f97316" }
    ]
  },
  {
    nome: "Urso",
    dica: "Floresta • Orelhas redondas",
    partes: [
      { tipo: "circulo", x: 158, y: 145, r: 22, cor: "#78350f" },
      { tipo: "circulo", x: 242, y: 145, r: 22, cor: "#78350f" },
      { tipo: "circulo", x: 200, y: 186, r: 54, cor: "#92400e" },
      { tipo: "elipse", x: 200, y: 202, rx: 22, ry: 16, cor: "#fde68a" },
      { tipo: "circulo", x: 200, y: 195, r: 7, cor: "#111827" },
      { tipo: "circulo", x: 180, y: 175, r: 5, cor: "#111827" },
      { tipo: "circulo", x: 220, y: 175, r: 5, cor: "#111827" },
      { tipo: "elipse", x: 200, y: 274, rx: 58, ry: 44, cor: "#92400e" }
    ]
  },
  {
    nome: "Coelho",
    dica: "Saltador • Orelhas compridas",
    partes: [
      { tipo: "elipse", x: 178, y: 118, rx: 14, ry: 44, cor: "#f8fafc" },
      { tipo: "elipse", x: 222, y: 118, rx: 14, ry: 44, cor: "#f8fafc" },
      { tipo: "circulo", x: 200, y: 192, r: 46, cor: "#f8fafc" },
      { tipo: "circulo", x: 184, y: 184, r: 5, cor: "#111827" },
      { tipo: "circulo", x: 216, y: 184, r: 5, cor: "#111827" },
      { tipo: "circulo", x: 200, y: 198, r: 5, cor: "#f472b6" },
      { tipo: "elipse", x: 200, y: 272, rx: 44, ry: 38, cor: "#f8fafc" }
    ]
  },
  {
    nome: "Raposa",
    dica: "Astuta • Focinho e cauda",
    partes: [
      { tipo: "triangulo", x1: 150, y1: 162, x2: 172, y2: 105, x3: 195, y3: 152, cor: "#ea580c" },
      { tipo: "triangulo", x1: 205, y1: 152, x2: 228, y2: 105, x3: 250, y3: 162, cor: "#ea580c" },
      { tipo: "triangulo", x1: 142, y1: 160, x2: 258, y2: 160, x3: 200, y3: 248, cor: "#f97316" },
      { tipo: "circulo", x: 182, y: 184, r: 5, cor: "#111827" },
      { tipo: "circulo", x: 218, y: 184, r: 5, cor: "#111827" },
      { tipo: "circulo", x: 200, y: 242, r: 8, cor: "#111827" }
    ]
  },
  {
    nome: "Porco",
    dica: "Fazenda • Focinho rosa",
    partes: [
      { tipo: "triangulo", x1: 155, y1: 158, x2: 174, y2: 122, x3: 192, y3: 152, cor: "#f472b6" },
      { tipo: "triangulo", x1: 208, y1: 152, x2: 226, y2: 122, x3: 245, y3: 158, cor: "#f472b6" },
      { tipo: "circulo", x: 200, y: 200, r: 58, cor: "#f9a8d4" },
      { tipo: "elipse", x: 200, y: 212, rx: 24, ry: 16, cor: "#f472b6" },
      { tipo: "circulo", x: 192, y: 212, r: 4, cor: "#831843" },
      { tipo: "circulo", x: 208, y: 212, r: 4, cor: "#831843" },
      { tipo: "circulo", x: 180, y: 186, r: 5, cor: "#111827" },
      { tipo: "circulo", x: 220, y: 186, r: 5, cor: "#111827" }
    ]
  },
  {
    nome: "Sapo",
    dica: "Lagoa • Pula e coaxa",
    partes: [
      { tipo: "circulo", x: 168, y: 152, r: 18, cor: "#22c55e" },
      { tipo: "circulo", x: 232, y: 152, r: 18, cor: "#22c55e" },
      { tipo: "elipse", x: 200, y: 216, rx: 66, ry: 48, cor: "#16a34a" },
      { tipo: "circulo", x: 168, y: 152, r: 7, cor: "#111827" },
      { tipo: "circulo", x: 232, y: 152, r: 7, cor: "#111827" },
      { tipo: "linha", x1: 164, y1: 224, x2: 236, y2: 224, cor: "#14532d", largura: 4 }
    ]
  },
  {
    nome: "Tartaruga",
    dica: "Mar • Casco protetor",
    partes: [
      { tipo: "circulo", x: 122, y: 220, r: 22, cor: "#22c55e" },
      { tipo: "elipse", x: 205, y: 220, rx: 68, ry: 44, cor: "#15803d" },
      { tipo: "retangulo", x: 154, y: 254, largura: 22, altura: 24, cor: "#16a34a" },
      { tipo: "retangulo", x: 234, y: 254, largura: 22, altura: 24, cor: "#16a34a" },
      { tipo: "circulo", x: 115, y: 215, r: 4, cor: "#111827" }
    ]
  },
  {
    nome: "Polvo",
    dica: "Oceano • Tentáculos",
    partes: [
      { tipo: "circulo", x: 200, y: 175, r: 54, cor: "#a855f7" },
      { tipo: "retangulo", x: 152, y: 218, largura: 16, altura: 58, cor: "#9333ea" },
      { tipo: "retangulo", x: 176, y: 222, largura: 16, altura: 66, cor: "#9333ea" },
      { tipo: "retangulo", x: 208, y: 222, largura: 16, altura: 66, cor: "#9333ea" },
      { tipo: "retangulo", x: 232, y: 218, largura: 16, altura: 58, cor: "#9333ea" },
      { tipo: "circulo", x: 182, y: 174, r: 5, cor: "#111827" },
      { tipo: "circulo", x: 218, y: 174, r: 5, cor: "#111827" }
    ]
  },
  {
    nome: "Tubarão",
    dica: "Mar • Barbatana dorsal",
    partes: [
      { tipo: "triangulo", x1: 258, y1: 205, x2: 312, y2: 162, x3: 312, y3: 248, cor: "#475569" },
      { tipo: "triangulo", x1: 182, y1: 172, x2: 208, y2: 116, x3: 234, y3: 172, cor: "#334155" },
      { tipo: "elipse", x: 200, y: 205, rx: 74, ry: 36, cor: "#64748b" },
      { tipo: "circulo", x: 152, y: 196, r: 5, cor: "#111827" }
    ]
  },
  {
    nome: "Baleia",
    dica: "Gigante • Oceano azul",
    partes: [
      { tipo: "elipse", x: 205, y: 212, rx: 86, ry: 52, cor: "#0284c7" },
      { tipo: "triangulo", x1: 282, y1: 202, x2: 325, y2: 165, x3: 312, y3: 212, cor: "#0369a1" },
      { tipo: "triangulo", x1: 282, y1: 212, x2: 328, y2: 242, x3: 288, y3: 232, cor: "#0369a1" },
      { tipo: "circulo", x: 156, y: 202, r: 6, cor: "#111827" },
      { tipo: "linha", x1: 185, y1: 158, x2: 172, y2: 115, cor: "#bae6fd", largura: 5 },
      { tipo: "linha", x1: 185, y1: 158, x2: 204, y2: 118, cor: "#bae6fd", largura: 5 }
    ]
  },
  {
    nome: "Borboleta",
    dica: "Inseto • Asas simétricas",
    partes: [
      { tipo: "circulo", x: 166, y: 176, r: 34, cor: "#ec4899" },
      { tipo: "circulo", x: 234, y: 176, r: 34, cor: "#ec4899" },
      { tipo: "circulo", x: 172, y: 228, r: 24, cor: "#a855f7" },
      { tipo: "circulo", x: 228, y: 228, r: 24, cor: "#a855f7" },
      { tipo: "elipse", x: 200, y: 206, rx: 10, ry: 56, cor: "#1e293b" },
      { tipo: "linha", x1: 196, y1: 154, x2: 176, y2: 122, cor: "#e2e8f0", largura: 3 },
      { tipo: "linha", x1: 204, y1: 154, x2: 224, y2: 122, cor: "#e2e8f0", largura: 3 }
    ]
  },
  {
    nome: "Abelha",
    dica: "Inseto • Listras amarelas",
    partes: [
      { tipo: "elipse", x: 176, y: 164, rx: 22, ry: 12, cor: "#e2e8f0" },
      { tipo: "elipse", x: 224, y: 164, rx: 22, ry: 12, cor: "#e2e8f0" },
      { tipo: "elipse", x: 200, y: 212, rx: 56, ry: 38, cor: "#facc15" },
      { tipo: "retangulo", x: 174, y: 178, largura: 14, altura: 68, cor: "#111827" },
      { tipo: "retangulo", x: 206, y: 176, largura: 14, altura: 72, cor: "#111827" },
      { tipo: "circulo", x: 156, y: 204, r: 5, cor: "#111827" }
    ]
  },
  {
    nome: "Joaninha",
    dica: "Inseto • Vermelha com pintas",
    partes: [
      { tipo: "circulo", x: 160, y: 196, r: 16, cor: "#111827" },
      { tipo: "circulo", x: 204, y: 204, r: 56, cor: "#ef4444" },
      { tipo: "circulo", x: 186, y: 188, r: 7, cor: "#111827" },
      { tipo: "circulo", x: 224, y: 188, r: 7, cor: "#111827" },
      { tipo: "circulo", x: 204, y: 226, r: 7, cor: "#111827" }
    ]
  },
  {
    nome: "Aranha",
    dica: "Teia • 8 patas",
    partes: [
      { tipo: "circulo", x: 200, y: 218, r: 34, cor: "#1e293b" },
      { tipo: "circulo", x: 200, y: 178, r: 18, cor: "#0f172a" },
      { tipo: "linha", x1: 172, y1: 192, x2: 126, y2: 156, cor: "#cbd5e1", largura: 4 },
      { tipo: "linha", x1: 168, y1: 210, x2: 116, y2: 204, cor: "#cbd5e1", largura: 4 },
      { tipo: "linha", x1: 170, y1: 228, x2: 122, y2: 256, cor: "#cbd5e1", largura: 4 },
      { tipo: "linha", x1: 228, y1: 192, x2: 274, y2: 156, cor: "#cbd5e1", largura: 4 },
      { tipo: "linha", x1: 232, y1: 210, x2: 284, y2: 204, cor: "#cbd5e1", largura: 4 },
      { tipo: "linha", x1: 230, y1: 228, x2: 278, y2: 256, cor: "#cbd5e1", largura: 4 }
    ]
  },
  {
    nome: "Cobra",
    dica: "Réptil • Rasteja",
    partes: [
      { tipo: "elipse", x: 162, y: 248, rx: 52, ry: 20, cor: "#22c55e" },
      { tipo: "elipse", x: 238, y: 224, rx: 52, ry: 20, cor: "#16a34a" },
      { tipo: "circulo", x: 275, y: 188, r: 22, cor: "#22c55e" },
      { tipo: "linha", x1: 296, y1: 188, x2: 326, y2: 188, cor: "#ef4444", largura: 4 }
    ]
  },
  {
    nome: "Dinossauro",
    dica: "Pré-história • Pescoço e cauda",
    partes: [
      { tipo: "elipse", x: 205, y: 228, rx: 64, ry: 38, cor: "#16a34a" },
      { tipo: "retangulo", x: 145, y: 148, largura: 28, altura: 82, cor: "#16a34a" },
      { tipo: "circulo", x: 154, y: 146, r: 26, cor: "#22c55e" },
      { tipo: "retangulo", x: 170, y: 256, largura: 20, altura: 34, cor: "#15803d" },
      { tipo: "retangulo", x: 225, y: 256, largura: 20, altura: 34, cor: "#15803d" },
      { tipo: "triangulo", x1: 264, y1: 218, x2: 332, y2: 245, x3: 264, y3: 254, cor: "#16a34a" }
    ]
  },
  {
    nome: "Nuvem",
    dica: "Céu • Água e sombra",
    partes: [
      { tipo: "circulo", x: 155, y: 210, r: 34, cor: "#e2e8f0" },
      { tipo: "circulo", x: 200, y: 186, r: 46, cor: "#f8fafc" },
      { tipo: "circulo", x: 246, y: 210, r: 34, cor: "#e2e8f0" },
      { tipo: "retangulo", x: 155, y: 208, largura: 92, altura: 36, cor: "#f8fafc" }
    ]
  },
  {
    nome: "Raio",
    dica: "Tempestade • Descarga elétrica",
    partes: [
      { tipo: "triangulo", x1: 218, y1: 95, x2: 142, y2: 204, x3: 205, y3: 204, cor: "#facc15" },
      { tipo: "triangulo", x1: 195, y1: 192, x2: 264, y2: 192, x3: 178, y3: 308, cor: "#fde047" }
    ]
  },
  {
    nome: "Montanha",
    dica: "Paisagem • Pico com neve",
    partes: [
      { tipo: "triangulo", x1: 95, y1: 295, x2: 205, y2: 112, x3: 315, y3: 295, cor: "#475569" },
      { tipo: "triangulo", x1: 164, y1: 180, x2: 205, y2: 112, x3: 246, y3: 180, cor: "#f8fafc" }
    ]
  },
  {
    nome: "Vulcão",
    dica: "Natureza • Lava incandescente",
    partes: [
      { tipo: "triangulo", x1: 98, y1: 298, x2: 175, y2: 138, x3: 302, y3: 298, cor: "#334155" },
      { tipo: "triangulo", x1: 175, y1: 138, x2: 225, y2: 138, x3: 202, y3: 212, cor: "#ef4444" },
      { tipo: "circulo", x: 182, y: 112, r: 16, cor: "#f97316" },
      { tipo: "circulo", x: 218, y: 98, r: 12, cor: "#facc15" }
    ]
  },
  {
    nome: "Ilha",
    dica: "Praia • Areia e coqueiro",
    partes: [
      { tipo: "elipse", x: 200, y: 274, rx: 108, ry: 26, cor: "#fde047" },
      { tipo: "linha", x1: 206, y1: 264, x2: 200, y2: 156, cor: "#78350f", largura: 10 },
      { tipo: "elipse", x: 168, y: 156, rx: 34, ry: 12, cor: "#16a34a" },
      { tipo: "elipse", x: 234, y: 156, rx: 34, ry: 12, cor: "#22c55e" },
      { tipo: "elipse", x: 200, y: 142, rx: 14, ry: 26, cor: "#15803d" }
    ]
  },
  {
    nome: "Cacto",
    dica: "Deserto • Espinhos verdes",
    partes: [
      { tipo: "retangulo", x: 184, y: 135, largura: 32, altura: 148, cor: "#16a34a" },
      { tipo: "retangulo", x: 144, y: 185, largura: 42, altura: 22, cor: "#22c55e" },
      { tipo: "retangulo", x: 144, y: 148, largura: 22, altura: 54, cor: "#22c55e" },
      { tipo: "retangulo", x: 214, y: 202, largura: 44, altura: 22, cor: "#22c55e" },
      { tipo: "retangulo", x: 236, y: 166, largura: 22, altura: 52, cor: "#22c55e" },
      { tipo: "retangulo", x: 166, y: 278, largura: 68, altura: 24, cor: "#b45309" }
    ]
  },
  {
    nome: "Cogumelo",
    dica: "Floresta • Chapéu com pintas",
    partes: [
      { tipo: "retangulo", x: 180, y: 205, largura: 40, altura: 82, cor: "#f8fafc" },
      { tipo: "circulo", x: 200, y: 192, r: 68, cor: "#dc2626" },
      { tipo: "retangulo", x: 128, y: 196, largura: 144, altura: 68, cor: "#1b2232" },
      { tipo: "circulo", x: 172, y: 168, r: 10, cor: "#ffffff" },
      { tipo: "circulo", x: 205, y: 146, r: 12, cor: "#ffffff" },
      { tipo: "circulo", x: 234, y: 172, r: 9, cor: "#ffffff" }
    ]
  },
  {
    nome: "Fogo",
    dica: "Calor • Chama viva",
    partes: [
      { tipo: "triangulo", x1: 138, y1: 278, x2: 200, y2: 102, x3: 262, y3: 278, cor: "#ef4444" },
      { tipo: "triangulo", x1: 162, y1: 278, x2: 200, y2: 152, x3: 238, y3: 278, cor: "#f97316" },
      { tipo: "triangulo", x1: 178, y1: 278, x2: 200, y2: 198, x3: 222, y3: 278, cor: "#facc15" }
    ]
  },
  {
    nome: "Gota",
    dica: "Água • Pura e azul",
    partes: [
      { tipo: "triangulo", x1: 154, y1: 215, x2: 200, y2: 112, x3: 246, y3: 215, cor: "#38bdf8" },
      { tipo: "circulo", x: 200, y: 228, r: 46, cor: "#0ea5e9" }
    ]
  },
  {
    nome: "Diamante",
    dica: "Joia • Brilho azul",
    partes: [
      { tipo: "triangulo", x1: 122, y1: 165, x2: 165, y2: 115, x3: 235, y3: 115, cor: "#7dd3fc" },
      { tipo: "triangulo", x1: 235, y1: 115, x2: 278, y2: 165, x3: 122, y3: 165, cor: "#38bdf8" },
      { tipo: "triangulo", x1: 122, y1: 165, x2: 278, y2: 165, x3: 200, y3: 292, cor: "#0284c7" }
    ]
  },
  {
    nome: "Avião",
    dica: "Céu • Asas e fuselagem",
    partes: [
      { tipo: "elipse", x: 200, y: 195, rx: 94, ry: 22, cor: "#f8fafc" },
      { tipo: "triangulo", x1: 175, y1: 185, x2: 238, y2: 115, x3: 232, y3: 195, cor: "#38bdf8" },
      { tipo: "triangulo", x1: 175, y1: 205, x2: 242, y2: 275, x3: 232, y3: 195, cor: "#0284c7" },
      { tipo: "triangulo", x1: 268, y1: 185, x2: 302, y2: 142, x3: 294, y3: 192, cor: "#ef4444" }
    ]
  },
  {
    nome: "Barco",
    dica: "Mar • Vela e casco",
    partes: [
      { tipo: "triangulo", x1: 112, y1: 235, x2: 288, y2: 235, x3: 256, y3: 282, cor: "#78350f" },
      { tipo: "linha", x1: 202, y1: 235, x2: 202, y2: 108, cor: "#e2e8f0", largura: 6 },
      { tipo: "triangulo", x1: 206, y1: 118, x2: 272, y2: 222, x3: 206, y3: 222, cor: "#f8fafc" },
      { tipo: "triangulo", x1: 198, y1: 142, x2: 142, y2: 222, x3: 198, y3: 222, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Trem",
    dica: "Trilhos • Locomotiva",
    partes: [
      { tipo: "retangulo", x: 118, y: 175, largura: 156, altura: 78, cor: "#dc2626" },
      { tipo: "retangulo", x: 138, y: 128, largura: 26, altura: 48, cor: "#1e293b" },
      { tipo: "retangulo", x: 214, y: 145, largura: 56, altura: 32, cor: "#facc15" },
      { tipo: "circulo", x: 152, y: 264, r: 22, cor: "#0f172a" },
      { tipo: "circulo", x: 206, y: 264, r: 22, cor: "#0f172a" },
      { tipo: "circulo", x: 258, y: 264, r: 22, cor: "#0f172a" }
    ]
  },
  {
    nome: "Bicicleta",
    dica: "Pedal • Duas rodas",
    partes: [
      { tipo: "circulo", x: 132, y: 245, r: 38, cor: "#1e293b" },
      { tipo: "circulo", x: 268, y: 245, r: 38, cor: "#1e293b" },
      { tipo: "linha", x1: 132, y1: 245, x2: 192, y2: 185, cor: "#38bdf8", largura: 6 },
      { tipo: "linha", x1: 192, y1: 185, x2: 254, y2: 185, cor: "#38bdf8", largura: 6 },
      { tipo: "linha", x1: 192, y1: 245, x2: 254, y2: 185, cor: "#38bdf8", largura: 6 },
      { tipo: "linha", x1: 254, y1: 185, x2: 268, y2: 245, cor: "#38bdf8", largura: 6 }
    ]
  },
  {
    nome: "Ônibus",
    dica: "Transporte • Coletivo",
    partes: [
      { tipo: "retangulo", x: 102, y: 148, largura: 196, altura: 104, cor: "#facc15" },
      { tipo: "retangulo", x: 118, y: 165, largura: 36, altura: 34, cor: "#38bdf8" },
      { tipo: "retangulo", x: 164, y: 165, largura: 36, altura: 34, cor: "#38bdf8" },
      { tipo: "retangulo", x: 210, y: 165, largura: 36, altura: 34, cor: "#38bdf8" },
      { tipo: "retangulo", x: 254, y: 165, largura: 30, altura: 68, cor: "#1e293b" },
      { tipo: "circulo", x: 148, y: 258, r: 22, cor: "#0f172a" },
      { tipo: "circulo", x: 254, y: 258, r: 22, cor: "#0f172a" }
    ]
  },
  {
    nome: "Moto",
    dica: "Estrada • Duas rodas e motor",
    partes: [
      { tipo: "circulo", x: 128, y: 248, r: 34, cor: "#0f172a" },
      { tipo: "circulo", x: 274, y: 248, r: 34, cor: "#0f172a" },
      { tipo: "elipse", x: 200, y: 202, rx: 52, ry: 20, cor: "#ef4444" },
      { tipo: "linha", x1: 238, y1: 195, x2: 266, y2: 148, cor: "#cbd5e1", largura: 6 },
      { tipo: "linha", x1: 162, y1: 195, x2: 148, y2: 174, cor: "#1e293b", largura: 8 }
    ]
  },
  {
    nome: "Submarino",
    dica: "Fundo do mar • Periscópio",
    partes: [
      { tipo: "retangulo", x: 192, y: 124, largura: 16, altura: 48, cor: "#eab308" },
      { tipo: "retangulo", x: 176, y: 168, largura: 48, altura: 24, cor: "#eab308" },
      { tipo: "elipse", x: 200, y: 220, rx: 92, ry: 38, cor: "#eab308" },
      { tipo: "circulo", x: 158, y: 220, r: 12, cor: "#38bdf8" },
      { tipo: "circulo", x: 200, y: 220, r: 12, cor: "#38bdf8" },
      { tipo: "circulo", x: 242, y: 220, r: 12, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Relógio",
    dica: "Tempo • Ponteiros",
    partes: [
      { tipo: "circulo", x: 200, y: 200, r: 74, cor: "#f8fafc" },
      { tipo: "circulo", x: 200, y: 200, r: 62, cor: "#0f172a" },
      { tipo: "linha", x1: 200, y1: 200, x2: 200, y2: 152, cor: "#facc15", largura: 5 },
      { tipo: "linha", x1: 200, y1: 200, x2: 238, y2: 214, cor: "#ef4444", largura: 4 },
      { tipo: "circulo", x: 200, y: 200, r: 6, cor: "#ffffff" }
    ]
  },
  {
    nome: "Chave",
    dica: "Segredo • Abre portas",
    partes: [
      { tipo: "circulo", x: 142, y: 200, r: 38, cor: "#eab308" },
      { tipo: "circulo", x: 142, y: 200, r: 18, cor: "#1b2232" },
      { tipo: "retangulo", x: 178, y: 190, largura: 112, altura: 20, cor: "#facc15" },
      { tipo: "retangulo", x: 248, y: 210, largura: 14, altura: 24, cor: "#facc15" },
      { tipo: "retangulo", x: 274, y: 210, largura: 14, altura: 28, cor: "#facc15" }
    ]
  },
  {
    nome: "Cadeado",
    dica: "Segurança • Trava",
    partes: [
      { tipo: "circulo", x: 200, y: 156, r: 42, cor: "#94a3b8" },
      { tipo: "circulo", x: 200, y: 156, r: 28, cor: "#1b2232" },
      { tipo: "retangulo", x: 144, y: 178, largura: 112, altura: 102, cor: "#eab308" },
      { tipo: "circulo", x: 200, y: 218, r: 10, cor: "#1e293b" },
      { tipo: "retangulo", x: 195, y: 222, largura: 10, altura: 26, cor: "#1e293b" }
    ]
  },
  {
    nome: "Lâmpada",
    dica: "Ideia • Iluminação",
    partes: [
      { tipo: "circulo", x: 200, y: 172, r: 54, cor: "#fde047" },
      { tipo: "retangulo", x: 178, y: 224, largura: 44, altura: 34, cor: "#94a3b8" },
      { tipo: "retangulo", x: 184, y: 258, largura: 32, altura: 16, cor: "#475569" }
    ]
  },
  {
    nome: "Vela",
    dica: "Luz • Chama suave",
    partes: [
      { tipo: "retangulo", x: 176, y: 172, largura: 48, altura: 118, cor: "#fef3c7" },
      { tipo: "elipse", x: 200, y: 138, rx: 14, ry: 28, cor: "#facc15" },
      { tipo: "retangulo", x: 152, y: 288, largura: 96, altura: 14, cor: "#d97706" }
    ]
  },
  {
    nome: "Livro",
    dica: "Leitura • Páginas",
    partes: [
      { tipo: "retangulo", x: 118, y: 132, largura: 82, altura: 146, cor: "#f8fafc" },
      { tipo: "retangulo", x: 200, y: 132, largura: 82, altura: 146, cor: "#e2e8f0" },
      { tipo: "retangulo", x: 196, y: 128, largura: 8, altura: 154, cor: "#2563eb" }
    ]
  },
  {
    nome: "Lápis",
    dica: "Escrita • Grafite e borracha",
    partes: [
      { tipo: "triangulo", x1: 120, y1: 192, x2: 164, y2: 168, x3: 164, y3: 216, cor: "#fde68a" },
      { tipo: "triangulo", x1: 120, y1: 192, x2: 136, y2: 183, x3: 136, y3: 201, cor: "#1e293b" },
      { tipo: "retangulo", x: 164, y: 168, largura: 112, altura: 48, cor: "#facc15" },
      { tipo: "retangulo", x: 276, y: 168, largura: 16, altura: 48, cor: "#94a3b8" },
      { tipo: "retangulo", x: 292, y: 168, largura: 22, altura: 48, cor: "#f472b6" }
    ]
  },
  {
    nome: "Tesoura",
    dica: "Corte • Lâminas e cabos",
    partes: [
      { tipo: "linha", x1: 125, y1: 150, x2: 285, y2: 245, cor: "#cbd5e1", largura: 8 },
      { tipo: "linha", x1: 125, y1: 245, x2: 285, y2: 150, cor: "#94a3b8", largura: 8 },
      { tipo: "circulo", x: 288, y: 145, r: 22, cor: "#ef4444" },
      { tipo: "circulo", x: 288, y: 250, r: 22, cor: "#ef4444" }
    ]
  },
  {
    nome: "Martelo",
    dica: "Ferramenta • Bate pregos",
    partes: [
      { tipo: "retangulo", x: 192, y: 145, largura: 18, altura: 148, cor: "#92400e" },
      { tipo: "retangulo", x: 132, y: 118, largura: 136, altura: 44, cor: "#64748b" }
    ]
  },
  {
    nome: "Guarda-Chuva",
    dica: "Chuva • Proteção",
    partes: [
      { tipo: "circulo", x: 200, y: 195, r: 78, cor: "#2563eb" },
      { tipo: "retangulo", x: 116, y: 195, largura: 168, altura: 86, cor: "#1b2232" },
      { tipo: "linha", x1: 200, y1: 118, x2: 200, y2: 268, cor: "#e2e8f0", largura: 6 },
      { tipo: "circulo", x: 188, y: 270, r: 12, cor: "#92400e" }
    ]
  },
  {
    nome: "Óculos",
    dica: "Visão • Lentes",
    partes: [
      { tipo: "circulo", x: 148, y: 205, r: 38, cor: "#0f172a" },
      { tipo: "circulo", x: 252, y: 205, r: 38, cor: "#0f172a" },
      { tipo: "circulo", x: 148, y: 205, r: 26, cor: "#38bdf8" },
      { tipo: "circulo", x: 252, y: 205, r: 26, cor: "#38bdf8" },
      { tipo: "retangulo", x: 186, y: 198, largura: 28, altura: 10, cor: "#0f172a" }
    ]
  },
  {
    nome: "Chapéu",
    dica: "Cabeça • Aba larga",
    partes: [
      { tipo: "elipse", x: 200, y: 236, rx: 94, ry: 22, cor: "#78350f" },
      { tipo: "retangulo", x: 152, y: 148, largura: 96, altura: 88, cor: "#92400e" },
      { tipo: "retangulo", x: 152, y: 208, largura: 96, altura: 16, cor: "#dc2626" }
    ]
  },
  {
    nome: "Boné",
    dica: "Esporte • Aba frontal",
    partes: [
      { tipo: "circulo", x: 200, y: 195, r: 58, cor: "#2563eb" },
      { tipo: "retangulo", x: 142, y: 195, largura: 116, altura: 64, cor: "#1b2232" },
      { tipo: "elipse", x: 224, y: 202, rx: 78, ry: 16, cor: "#1d4ed8" }
    ]
  },
  {
    nome: "Tênis",
    dica: "Calçado • Solado e cadarço",
    partes: [
      { tipo: "retangulo", x: 115, y: 232, largura: 174, altura: 34, cor: "#f8fafc" },
      { tipo: "retangulo", x: 122, y: 188, largura: 124, altura: 46, cor: "#ef4444" },
      { tipo: "triangulo", x1: 246, y1: 212, x2: 294, y2: 234, x3: 246, y3: 234, cor: "#ef4444" },
      { tipo: "linha", x1: 188, y1: 198, x2: 212, y2: 198, cor: "#f8fafc", largura: 4 },
      { tipo: "linha", x1: 196, y1: 212, x2: 220, y2: 212, cor: "#f8fafc", largura: 4 }
    ]
  },
  {
    nome: "Camisa",
    dica: "Roupa • Mangas curtas",
    partes: [
      { tipo: "retangulo", x: 150, y: 148, largura: 100, altura: 138, cor: "#38bdf8" },
      { tipo: "triangulo", x1: 150, y1: 148, x2: 106, y2: 192, x3: 150, y3: 212, cor: "#0284c7" },
      { tipo: "triangulo", x1: 250, y1: 148, x2: 294, y2: 192, x3: 250, y3: 212, cor: "#0284c7" },
      { tipo: "circulo", x: 200, y: 148, r: 22, cor: "#1b2232" }
    ]
  },
  {
    nome: "Mochila",
    dica: "Escola • Bolso frontal",
    partes: [
      { tipo: "circulo", x: 200, y: 156, r: 58, cor: "#1d4ed8" },
      { tipo: "retangulo", x: 142, y: 156, largura: 116, altura: 128, cor: "#2563eb" },
      { tipo: "retangulo", x: 162, y: 214, largura: 76, altura: 54, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Violão",
    dica: "Música • Cordas e corpo",
    partes: [
      { tipo: "circulo", x: 200, y: 252, r: 46, cor: "#b45309" },
      { tipo: "circulo", x: 200, y: 202, r: 32, cor: "#d97706" },
      { tipo: "circulo", x: 200, y: 244, r: 16, cor: "#451a03" },
      { tipo: "retangulo", x: 191, y: 102, largura: 18, altura: 82, cor: "#78350f" }
    ]
  },
  {
    nome: "Tambor",
    dica: "Ritmo • Batida",
    partes: [
      { tipo: "retangulo", x: 132, y: 165, largura: 136, altura: 104, cor: "#dc2626" },
      { tipo: "elipse", x: 200, y: 165, rx: 68, ry: 20, cor: "#f8fafc" },
      { tipo: "elipse", x: 200, y: 269, rx: 68, ry: 20, cor: "#cbd5e1" },
      { tipo: "linha", x1: 128, y1: 128, x2: 208, y2: 178, cor: "#eab308", largura: 6 },
      { tipo: "linha", x1: 272, y1: 128, x2: 192, y2: 178, cor: "#eab308", largura: 6 }
    ]
  },
  {
    nome: "Microfone",
    dica: "Palco • Voz ao vivo",
    partes: [
      { tipo: "circulo", x: 200, y: 142, r: 42, cor: "#475569" },
      { tipo: "triangulo", x1: 168, y1: 172, x2: 232, y2: 172, x3: 214, y3: 295, cor: "#1e293b" },
      { tipo: "triangulo", x1: 168, y1: 172, x2: 186, y2: 295, x3: 214, y3: 295, cor: "#334155" }
    ]
  },
  {
    nome: "Controle",
    dica: "Games • Botões e analógico",
    partes: [
      { tipo: "circulo", x: 142, y: 222, r: 40, cor: "#334155" },
      { tipo: "circulo", x: 258, y: 222, r: 40, cor: "#334155" },
      { tipo: "retangulo", x: 142, y: 182, largura: 116, altura: 68, cor: "#334155" },
      { tipo: "retangulo", x: 132, y: 206, largura: 36, altura: 12, cor: "#94a3b8" },
      { tipo: "retangulo", x: 144, y: 194, largura: 12, altura: 36, cor: "#94a3b8" },
      { tipo: "circulo", x: 254, y: 198, r: 8, cor: "#ef4444" },
      { tipo: "circulo", x: 274, y: 212, r: 8, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Celular",
    dica: "Bolso • Tela sensível",
    partes: [
      { tipo: "retangulo", x: 148, y: 98, largura: 104, altura: 188, cor: "#1e293b" },
      { tipo: "retangulo", x: 156, y: 114, largura: 88, altura: 152, cor: "#38bdf8" },
      { tipo: "circulo", x: 200, y: 276, r: 6, cor: "#94a3b8" }
    ]
  },
  {
    nome: "Notebook",
    dica: "Computador • Tela e teclado",
    partes: [
      { tipo: "retangulo", x: 126, y: 112, largura: 148, altura: 112, cor: "#334155" },
      { tipo: "retangulo", x: 136, y: 122, largura: 128, altura: 92, cor: "#0ea5e9" },
      { tipo: "retangulo", x: 96, y: 224, largura: 208, altura: 22, cor: "#94a3b8" }
    ]
  },
  {
    nome: "TV",
    dica: "Sala • Canal e antena",
    partes: [
      { tipo: "linha", x1: 200, y1: 142, x2: 156, y2: 96, cor: "#94a3b8", largura: 4 },
      { tipo: "linha", x1: 200, y1: 142, x2: 244, y2: 96, cor: "#94a3b8", largura: 4 },
      { tipo: "retangulo", x: 108, y: 142, largura: 184, altura: 126, cor: "#1e293b" },
      { tipo: "retangulo", x: 118, y: 152, largura: 142, altura: 106, cor: "#0284c7" },
      { tipo: "circulo", x: 276, y: 178, r: 8, cor: "#64748b" },
      { tipo: "circulo", x: 276, y: 204, r: 8, cor: "#64748b" }
    ]
  },
  {
    nome: "Câmera",
    dica: "Foto • Lente e flash",
    partes: [
      { tipo: "retangulo", x: 162, y: 136, largura: 46, altura: 22, cor: "#475569" },
      { tipo: "retangulo", x: 108, y: 156, largura: 184, altura: 114, cor: "#334155" },
      { tipo: "circulo", x: 200, y: 213, r: 38, cor: "#0f172a" },
      { tipo: "circulo", x: 200, y: 213, r: 22, cor: "#38bdf8" },
      { tipo: "retangulo", x: 256, y: 168, largura: 22, altura: 12, cor: "#facc15" }
    ]
  },
  {
    nome: "Bateria",
    dica: "Energia • Carga",
    partes: [
      { tipo: "retangulo", x: 174, y: 104, largura: 52, altura: 20, cor: "#94a3b8" },
      { tipo: "retangulo", x: 132, y: 124, largura: 136, altura: 174, cor: "#1e293b" },
      { tipo: "retangulo", x: 146, y: 226, largura: 108, altura: 58, cor: "#22c55e" },
      { tipo: "retangulo", x: 146, y: 164, largura: 108, altura: 52, cor: "#eab308" }
    ]
  },
  {
    nome: "Troféu",
    dica: "Campeão • 1º lugar",
    partes: [
      { tipo: "circulo", x: 134, y: 166, r: 22, cor: "#eab308" },
      { tipo: "circulo", x: 266, y: 166, r: 22, cor: "#eab308" },
      { tipo: "retangulo", x: 146, y: 118, largura: 108, altura: 96, cor: "#facc15" },
      { tipo: "retangulo", x: 188, y: 214, largura: 24, altura: 46, cor: "#eab308" },
      { tipo: "retangulo", x: 152, y: 260, largura: 96, altura: 28, cor: "#78350f" }
    ]
  },
  {
    nome: "Medalha",
    dica: "Pódio • Ouro e fita",
    partes: [
      { tipo: "triangulo", x1: 158, y1: 102, x2: 200, y2: 182, x3: 136, y3: 102, cor: "#ef4444" },
      { tipo: "triangulo", x1: 242, y1: 102, x2: 264, y2: 102, x3: 200, y3: 182, cor: "#2563eb" },
      { tipo: "circulo", x: 200, y: 224, r: 52, cor: "#facc15" },
      { tipo: "circulo", x: 200, y: 224, r: 36, cor: "#eab308" }
    ]
  },
  {
    nome: "Bomba",
    dica: "Explosão • Pavio aceso",
    partes: [
      { tipo: "retangulo", x: 188, y: 122, largura: 24, altura: 34, cor: "#475569" },
      { tipo: "circulo", x: 200, y: 216, r: 66, cor: "#1e293b" },
      { tipo: "circulo", x: 214, y: 106, r: 12, cor: "#facc15" }
    ]
  },
  {
    nome: "Arco",
    dica: "Flecha • Mira",
    partes: [
      { tipo: "circulo", x: 162, y: 200, r: 88, cor: "#92400e" },
      { tipo: "circulo", x: 162, y: 200, r: 74, cor: "#1b2232" },
      { tipo: "linha", x1: 162, y1: 112, x2: 162, y2: 288, cor: "#e2e8f0", largura: 3 },
      { tipo: "linha", x1: 118, y1: 200, x2: 304, y2: 200, cor: "#f8fafc", largura: 5 },
      { tipo: "triangulo", x1: 286, y1: 186, x2: 320, y2: 200, x3: 286, y3: 214, cor: "#cbd5e1" }
    ]
  },
  {
    nome: "Dado",
    dica: "Sorte • 6 lados",
    partes: [
      { tipo: "retangulo", x: 132, y: 132, largura: 136, altura: 136, cor: "#f8fafc" },
      { tipo: "circulo", x: 166, y: 166, r: 11, cor: "#0f172a" },
      { tipo: "circulo", x: 234, y: 166, r: 11, cor: "#0f172a" },
      { tipo: "circulo", x: 200, y: 200, r: 11, cor: "#0f172a" },
      { tipo: "circulo", x: 166, y: 234, r: 11, cor: "#0f172a" },
      { tipo: "circulo", x: 234, y: 234, r: 11, cor: "#0f172a" }
    ]
  },
  {
    nome: "Carta",
    dica: "Baralho • Naipe",
    partes: [
      { tipo: "retangulo", x: 136, y: 108, largura: 128, altura: 184, cor: "#f8fafc" },
      { tipo: "circulo", x: 186, y: 188, r: 22, cor: "#dc2626" },
      { tipo: "circulo", x: 214, y: 188, r: 22, cor: "#dc2626" },
      { tipo: "triangulo", x1: 166, y1: 196, x2: 234, y2: 196, x3: 200, y3: 248, cor: "#dc2626" }
    ]
  },
  {
    nome: "Peça",
    dica: "Quebra-cabeça • Encaixe",
    partes: [
      { tipo: "retangulo", x: 142, y: 142, largura: 116, altura: 116, cor: "#38bdf8" },
      { tipo: "circulo", x: 200, y: 134, r: 24, cor: "#38bdf8" },
      { tipo: "circulo", x: 266, y: 200, r: 24, cor: "#38bdf8" },
      { tipo: "circulo", x: 142, y: 200, r: 24, cor: "#1b2232" }
    ]
  },
  {
    nome: "Planeta",
    dica: "Espaço • Com anel",
    partes: [
      { tipo: "circulo", x: 200, y: 200, r: 54, cor: "#a855f7" },
      { tipo: "elipse", x: 200, y: 206, rx: 108, ry: 22, cor: "#facc15" },
      { tipo: "circulo", x: 200, y: 200, r: 52, cor: "#9333ea" }
    ]
  },
  {
    nome: "Cometa",
    dica: "Céu • Cauda brilhante",
    partes: [
      { tipo: "triangulo", x1: 218, y1: 168, x2: 318, y2: 268, x3: 182, y3: 218, cor: "#38bdf8" },
      { tipo: "circulo", x: 184, y: 184, r: 34, cor: "#f8fafc" }
    ]
  },
  {
    nome: "OVNI",
    dica: "Ficção • Disco voador",
    partes: [
      { tipo: "circulo", x: 200, y: 172, r: 44, cor: "#7dd3fc" },
      { tipo: "elipse", x: 200, y: 208, rx: 98, ry: 26, cor: "#94a3b8" },
      { tipo: "circulo", x: 150, y: 210, r: 8, cor: "#facc15" },
      { tipo: "circulo", x: 200, y: 216, r: 8, cor: "#22c55e" },
      { tipo: "circulo", x: 250, y: 210, r: 8, cor: "#f43f5e" }
    ]
  },
  {
    nome: "Robô",
    dica: "Máquina • Antena e visor",
    partes: [
      { tipo: "linha", x1: 200, y1: 132, x2: 200, y2: 92, cor: "#94a3b8", largura: 5 },
      { tipo: "circulo", x: 200, y: 88, r: 9, cor: "#ef4444" },
      { tipo: "retangulo", x: 142, y: 132, largura: 116, altura: 82, cor: "#cbd5e1" },
      { tipo: "retangulo", x: 160, y: 156, largura: 80, altura: 28, cor: "#0f172a" },
      { tipo: "circulo", x: 180, y: 170, r: 7, cor: "#38bdf8" },
      { tipo: "circulo", x: 220, y: 170, r: 7, cor: "#38bdf8" },
      { tipo: "retangulo", x: 154, y: 222, largura: 92, altura: 72, cor: "#94a3b8" }
    ]
  },
  {
    nome: "Fantasma",
    dica: "Assombração • Lençol branco",
    partes: [
      { tipo: "circulo", x: 200, y: 176, r: 58, cor: "#f8fafc" },
      { tipo: "retangulo", x: 142, y: 176, largura: 116, altura: 96, cor: "#f8fafc" },
      { tipo: "triangulo", x1: 142, y1: 272, x2: 180, y2: 272, x3: 161, y3: 302, cor: "#1b2232" },
      { tipo: "triangulo", x1: 181, y1: 272, x2: 219, y2: 272, x3: 200, y3: 302, cor: "#1b2232" },
      { tipo: "triangulo", x1: 220, y1: 272, x2: 258, y2: 272, x3: 239, y3: 302, cor: "#1b2232" },
      { tipo: "circulo", x: 180, y: 172, r: 9, cor: "#0f172a" },
      { tipo: "circulo", x: 220, y: 172, r: 9, cor: "#0f172a" }
    ]
  },
  {
    nome: "Castelo",
    dica: "Reino • Torres e muralha",
    partes: [
      { tipo: "retangulo", x: 122, y: 150, largura: 42, altura: 146, cor: "#94a3b8" },
      { tipo: "retangulo", x: 236, y: 150, largura: 42, altura: 146, cor: "#94a3b8" },
      { tipo: "retangulo", x: 164, y: 196, largura: 72, altura: 100, cor: "#cbd5e1" },
      { tipo: "triangulo", x1: 116, y1: 150, x2: 143, y2: 102, x3: 170, y3: 150, cor: "#dc2626" },
      { tipo: "triangulo", x1: 230, y1: 150, x2: 257, y2: 102, x3: 284, y3: 150, cor: "#dc2626" },
      { tipo: "retangulo", x: 186, y: 242, largura: 28, altura: 54, cor: "#78350f" }
    ]
  },
  {
    nome: "Âncora",
    dica: "Navio • Fundo do mar",
    partes: [
      { tipo: "circulo", x: 200, y: 126, r: 18, cor: "#cbd5e1" },
      { tipo: "circulo", x: 200, y: 126, r: 8, cor: "#1b2232" },
      { tipo: "retangulo", x: 194, y: 144, largura: 12, altura: 132, cor: "#94a3b8" },
      { tipo: "retangulo", x: 156, y: 168, largura: 88, altura: 12, cor: "#94a3b8" },
      { tipo: "elipse", x: 200, y: 256, rx: 66, ry: 26, cor: "#94a3b8" },
      { tipo: "elipse", x: 200, y: 246, rx: 52, ry: 18, cor: "#1b2232" }
    ]
  },
  {
    nome: "Bússola",
    dica: "Rumo • Norte e sul",
    partes: [
      { tipo: "circulo", x: 200, y: 200, r: 74, cor: "#cbd5e1" },
      { tipo: "circulo", x: 200, y: 200, r: 60, cor: "#0f172a" },
      { tipo: "triangulo", x1: 186, y1: 200, x2: 200, y2: 146, x3: 214, y3: 200, cor: "#ef4444" },
      { tipo: "triangulo", x1: 186, y1: 200, x2: 214, y2: 200, x3: 200, y3: 254, cor: "#f8fafc" }
    ]
  },
  {
    nome: "Ampulheta",
    dica: "Areia • Contagem",
    partes: [
      { tipo: "retangulo", x: 132, y: 112, largura: 136, altura: 18, cor: "#92400e" },
      { tipo: "retangulo", x: 132, y: 270, largura: 136, altura: 18, cor: "#92400e" },
      { tipo: "triangulo", x1: 148, y1: 130, x2: 252, y2: 130, x3: 200, y3: 200, cor: "#fde68a" },
      { tipo: "triangulo", x1: 200, y1: 200, x2: 252, y2: 270, x3: 148, y3: 270, cor: "#facc15" }
    ]
  },
  {
    nome: "Pincel",
    dica: "Arte • Cerdas e cabo",
    partes: [
      { tipo: "triangulo", x1: 174, y1: 162, x2: 200, y2: 96, x3: 226, y3: 162, cor: "#38bdf8" },
      { tipo: "retangulo", x: 174, y1: 162, largura: 52, altura: 22, cor: "#94a3b8" },
      { tipo: "retangulo", x: 186, y: 184, largura: 28, altura: 114, cor: "#b45309" }
    ]
  },
  {
    nome: "Paleta",
    dica: "Pintura • Cores",
    partes: [
      { tipo: "elipse", x: 200, y: 202, rx: 84, ry: 62, cor: "#fde68a" },
      { tipo: "circulo", x: 232, y: 224, r: 18, cor: "#1b2232" },
      { tipo: "circulo", x: 164, y: 174, r: 12, cor: "#ef4444" },
      { tipo: "circulo", x: 204, y: 162, r: 12, cor: "#facc15" },
      { tipo: "circulo", x: 242, y: 182, r: 12, cor: "#38bdf8" },
      { tipo: "circulo", x: 166, y: 222, r: 12, cor: "#22c55e" }
    ]
  },
  {
    nome: "Balão",
    dica: "Festa • Sobe no ar",
    partes: [
      { tipo: "circulo", x: 200, y: 178, r: 56, cor: "#f43f5e" },
      { tipo: "triangulo", x1: 188, y1: 232, x2: 212, y2: 232, x3: 200, y3: 252, cor: "#e11d48" },
      { tipo: "linha", x1: 200, y1: 252, x2: 192, y2: 312, cor: "#cbd5e1", largura: 3 }
    ]
  },
  {
    nome: "Presente",
    dica: "Surpresa • Caixa e laço",
    partes: [
      { tipo: "retangulo", x: 138, y: 174, largura: 124, altura: 108, cor: "#ef4444" },
      { tipo: "retangulo", x: 128, y: 152, largura: 144, altura: 26, cor: "#dc2626" },
      { tipo: "retangulo", x: 190, y: 152, largura: 20, altura: 130, cor: "#facc15" },
      { tipo: "circulo", x: 184, y: 140, r: 14, cor: "#fde047" },
      { tipo: "circulo", x: 216, y: 140, r: 14, cor: "#fde047" }
    ]
  },
  {
    nome: "Árvore de Natal",
    dica: "Festa • Pinheiro decorado",
    partes: [
      { tipo: "retangulo", x: 182, y: 258, largura: 36, altura: 44, cor: "#78350f" },
      { tipo: "triangulo", x1: 118, y1: 264, x2: 200, y2: 178, x3: 282, y3: 264, cor: "#15803d" },
      { tipo: "triangulo", x1: 134, y1: 214, x2: 200, y2: 134, x3: 266, y3: 214, cor: "#16a34a" },
      { tipo: "triangulo", x1: 154, y1: 164, x2: 200, y2: 96, x3: 246, y3: 164, cor: "#22c55e" },
      { tipo: "circulo", x: 178, y: 232, r: 7, cor: "#ef4444" },
      { tipo: "circulo", x: 224, y: 216, r: 7, cor: "#facc15" },
      { tipo: "circulo", x: 192, y: 174, r: 7, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Boneco de Neve",
    dica: "Inverno • Três bolas",
    partes: [
      { tipo: "circulo", x: 200, y: 266, r: 44, cor: "#f8fafc" },
      { tipo: "circulo", x: 200, y: 202, r: 32, cor: "#f8fafc" },
      { tipo: "circulo", x: 200, y: 148, r: 24, cor: "#f8fafc" },
      { tipo: "triangulo", x1: 200, y1: 146, x2: 238, y2: 152, x3: 200, y3: 158, cor: "#f97316" },
      { tipo: "circulo", x: 192, y: 142, r: 3, cor: "#0f172a" },
      { tipo: "circulo", x: 210, y: 142, r: 3, cor: "#0f172a" },
      { tipo: "retangulo", x: 174, y: 170, largura: 52, altura: 12, cor: "#ef4444" }
    ]
  },
  {
    nome: "Cadeira",
    dica: "Móvel • Assento e encosto",
    partes: [
      { tipo: "retangulo", x: 156, y: 108, largura: 18, altura: 104, cor: "#92400e" },
      { tipo: "retangulo", x: 142, y: 204, largura: 116, altura: 20, cor: "#b45309" },
      { tipo: "retangulo", x: 148, y: 224, largura: 16, altura: 78, cor: "#78350f" },
      { tipo: "retangulo", x: 236, y: 224, largura: 16, altura: 78, cor: "#78350f" }
    ]
  },
  {
    nome: "Sofá",
    dica: "Sala • Descanso",
    partes: [
      { tipo: "retangulo", x: 128, y: 154, largura: 144, altura: 68, cor: "#2563eb" },
      { tipo: "retangulo", x: 108, y: 196, largura: 184, altura: 58, cor: "#1d4ed8" },
      { tipo: "retangulo", x: 122, y: 254, largura: 18, altura: 20, cor: "#475569" },
      { tipo: "retangulo", x: 260, y: 254, largura: 18, altura: 20, cor: "#475569" }
    ]
  },
  {
    nome: "Mesa",
    dica: "Jantar • Tampo e pés",
    partes: [
      { tipo: "retangulo", x: 104, y: 162, largura: 192, altura: 26, cor: "#b45309" },
      { tipo: "retangulo", x: 126, y: 188, largura: 20, altura: 108, cor: "#78350f" },
      { tipo: "retangulo", x: 254, y: 188, largura: 20, altura: 108, cor: "#78350f" }
    ]
  },
  {
    nome: "Porta",
    dica: "Entrada • Maçaneta",
    partes: [
      { tipo: "retangulo", x: 140, y: 96, largura: 120, altura: 206, cor: "#92400e" },
      { tipo: "retangulo", x: 158, y: 116, largura: 84, altura: 72, cor: "#78350f" },
      { tipo: "retangulo", x: 158, y: 204, largura: 84, altura: 82, cor: "#78350f" },
      { tipo: "circulo", x: 238, y: 202, r: 8, cor: "#facc15" }
    ]
  },
  {
    nome: "Janela",
    dica: "Parede • Vidro dividido",
    partes: [
      { tipo: "retangulo", x: 122, y: 114, largura: 156, altura: 172, cor: "#f8fafc" },
      { tipo: "retangulo", x: 136, y: 128, largura: 58, altura: 64, cor: "#38bdf8" },
      { tipo: "retangulo", x: 206, y: 128, largura: 58, altura: 64, cor: "#38bdf8" },
      { tipo: "retangulo", x: 136, y: 204, largura: 58, altura: 68, cor: "#38bdf8" },
      { tipo: "retangulo", x: 206, y: 204, largura: 58, altura: 68, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Escada",
    dica: "Subida • Degraus",
    partes: [
      { tipo: "linha", x1: 148, y1: 96, x2: 148, y2: 304, cor: "#b45309", largura: 10 },
      { tipo: "linha", x1: 252, y1: 96, x2: 252, y2: 304, cor: "#b45309", largura: 10 },
      { tipo: "retangulo", x: 148, y: 128, largura: 104, altura: 12, cor: "#d97706" },
      { tipo: "retangulo", x: 148, y: 172, largura: 104, altura: 12, cor: "#d97706" },
      { tipo: "retangulo", x: 148, y: 216, largura: 104, altura: 12, cor: "#d97706" },
      { tipo: "retangulo", x: 148, y: 260, largura: 104, altura: 12, cor: "#d97706" }
    ]
  },
  {
    nome: "Bandeira",
    dica: "Mastro • Tecido ao vento",
    partes: [
      { tipo: "retangulo", x: 124, y: 94, largura: 14, altura: 212, cor: "#cbd5e1" },
      { tipo: "retangulo", x: 138, y: 112, largura: 152, altura: 96, cor: "#16a34a" },
      { tipo: "circulo", x: 214, y: 160, r: 28, cor: "#facc15" }
    ]
  },
  {
    nome: "Ponte",
    dica: "Travessia • Rio",
    partes: [
      { tipo: "retangulo", x: 96, y: 186, largura: 208, altura: 26, cor: "#64748b" },
      { tipo: "retangulo", x: 124, y: 212, largura: 24, altura: 88, cor: "#475569" },
      { tipo: "retangulo", x: 252, y: 212, largura: 24, altura: 88, cor: "#475569" },
      { tipo: "circulo", x: 200, y: 298, r: 52, cor: "#0284c7" }
    ]
  },
  {
    nome: "Farol",
    dica: "Costa • Luz guia",
    partes: [
      { tipo: "triangulo", x1: 154, y1: 296, x2: 200, y2: 122, x3: 246, y3: 296, cor: "#f8fafc" },
      { tipo: "retangulo", x: 174, y: 218, largura: 52, altura: 28, cor: "#dc2626" },
      { tipo: "retangulo", x: 182, y: 98, largura: 36, altura: 28, cor: "#facc15" },
      { tipo: "triangulo", x1: 176, y1: 98, x2: 200, y2: 74, x3: 224, y3: 98, cor: "#1e293b" }
    ]
  },
  {
    nome: "Moinho",
    dica: "Vento • Hélices",
    partes: [
      { tipo: "triangulo", x1: 146, y1: 298, x2: 200, y2: 132, x3: 254, y3: 298, cor: "#e2e8f0" },
      { tipo: "linha", x1: 122, y1: 102, x2: 278, y2: 214, cor: "#78350f", largura: 8 },
      { tipo: "linha", x1: 278, y1: 102, x2: 122, y2: 214, cor: "#78350f", largura: 8 },
      { tipo: "circulo", x: 200, y: 158, r: 12, cor: "#eab308" }
    ]
  },
  {
    nome: "Prédio",
    dica: "Cidade • Vários andares",
    partes: [
      { tipo: "retangulo", x: 138, y: 92, largura: 124, altura: 212, cor: "#475569" },
      { tipo: "retangulo", x: 156, y: 112, largura: 22, altura: 22, cor: "#fde047" },
      { tipo: "retangulo", x: 189, y: 112, largura: 22, altura: 22, cor: "#38bdf8" },
      { tipo: "retangulo", x: 222, y: 112, largura: 22, altura: 22, cor: "#fde047" },
      { tipo: "retangulo", x: 156, y: 156, largura: 22, altura: 22, cor: "#38bdf8" },
      { tipo: "retangulo", x: 189, y: 156, largura: 22, altura: 22, cor: "#fde047" },
      { tipo: "retangulo", x: 222, y: 156, largura: 22, altura: 22, cor: "#38bdf8" },
      { tipo: "retangulo", x: 156, y: 200, largura: 22, altura: 22, cor: "#fde047" },
      { tipo: "retangulo", x: 189, y: 200, largura: 22, altura: 22, cor: "#38bdf8" },
      { tipo: "retangulo", x: 222, y: 200, largura: 22, altura: 22, cor: "#fde047" }
    ]
  },
  {
    nome: "Semáforo",
    dica: "Trânsito • Luzes",
    partes: [
      { tipo: "retangulo", x: 162, y: 98, largura: 76, altura: 186, cor: "#1e293b" },
      { tipo: "circulo", x: 200, y: 136, r: 20, cor: "#ef4444" },
      { tipo: "circulo", x: 200, y: 190, r: 20, cor: "#facc15" },
      { tipo: "circulo", x: 200, y: 244, r: 20, cor: "#22c55e" }
    ]
  },
  {
    nome: "Placa",
    dica: "Aviso • Pare",
    partes: [
      { tipo: "retangulo", x: 194, y: 212, largura: 12, altura: 94, cor: "#94a3b8" },
      { tipo: "circulo", x: 200, y: 162, r: 58, cor: "#dc2626" },
      { tipo: "circulo", x: 200, y: 162, r: 42, cor: "#f8fafc" },
      { tipo: "retangulo", x: 170, y: 154, largura: 60, altura: 16, cor: "#dc2626" }
    ]
  },
  {
    nome: "Sino",
    dica: "Som • Badalada",
    partes: [
      { tipo: "circulo", x: 200, y: 182, r: 56, cor: "#eab308" },
      { tipo: "retangulo", x: 144, y: 182, largura: 112, altura: 66, cor: "#facc15" },
      { tipo: "retangulo", x: 132, y: 244, largura: 136, altura: 16, cor: "#ca8a04" },
      { tipo: "circulo", x: 200, y: 268, r: 12, cor: "#78350f" }
    ]
  },
  {
    nome: "Espelho",
    dica: "Reflexo • Moldura",
    partes: [
      { tipo: "elipse", x: 200, y: 196, rx: 72, ry: 94, cor: "#eab308" },
      { tipo: "elipse", x: 200, y: 196, rx: 56, ry: 78, cor: "#bae6fd" },
      { tipo: "linha", x1: 172, y1: 146, x2: 222, y2: 238, cor: "#f8fafc", largura: 6 }
    ]
  },
  {
    nome: "Prato",
    dica: "Mesa • Louça",
    partes: [
      { tipo: "circulo", x: 200, y: 205, r: 78, cor: "#cbd5e1" },
      { tipo: "circulo", x: 200, y: 205, r: 54, cor: "#f8fafc" }
    ]
  },
  {
    nome: "Garfo",
    dica: "Talher • Refeição",
    partes: [
      { tipo: "retangulo", x: 168, y: 104, largura: 12, altura: 68, cor: "#cbd5e1" },
      { tipo: "retangulo", x: 194, y: 104, largura: 12, altura: 68, cor: "#cbd5e1" },
      { tipo: "retangulo", x: 220, y: 104, largura: 12, altura: 68, cor: "#cbd5e1" },
      { tipo: "retangulo", x: 168, y: 166, largura: 64, altura: 24, cor: "#94a3b8" },
      { tipo: "retangulo", x: 190, y: 190, largura: 20, altura: 112, cor: "#cbd5e1" }
    ]
  },
  {
    nome: "Colher",
    dica: "Talher • Concha",
    partes: [
      { tipo: "elipse", x: 200, y: 148, rx: 38, ry: 52, cor: "#cbd5e1" },
      { tipo: "retangulo", x: 190, y: 196, largura: 20, altura: 106, cor: "#94a3b8" }
    ]
  },
  {
    nome: "Garrafa",
    dica: "Líquido • Gargalo",
    partes: [
      { tipo: "retangulo", x: 184, y: 98, largura: 32, altura: 58, cor: "#38bdf8" },
      { tipo: "retangulo", x: 180, y: 92, largura: 40, altura: 14, cor: "#94a3b8" },
      { tipo: "retangulo", x: 156, y: 156, largura: 88, altura: 142, cor: "#0284c7" },
      { tipo: "retangulo", x: 156, y: 196, largura: 88, altura: 58, cor: "#f8fafc" }
    ]
  },
  {
    nome: "Copo",
    dica: "Bebida • Transparente",
    partes: [
      { tipo: "triangulo", x1: 148, y1: 128, x2: 252, y2: 128, x3: 234, y3: 282, cor: "#bae6fd" },
      { tipo: "triangulo", x1: 148, y1: 128, x2: 166, y2: 282, x3: 234, y3: 282, cor: "#7dd3fc" },
      { tipo: "retangulo", x: 156, y: 178, largura: 88, altura: 96, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Pipa",
    dica: "Vento • Rabo e linha",
    partes: [
      { tipo: "triangulo", x1: 200, y1: 104, x2: 264, y2: 178, x3: 136, y3: 178, cor: "#f43f5e" },
      { tipo: "triangulo", x1: 136, y1: 178, x2: 264, y2: 178, x3: 200, y3: 252, cor: "#facc15" },
      { tipo: "linha", x1: 200, y1: 252, x2: 222, y2: 312, cor: "#e2e8f0", largura: 3 }
    ]
  },
  {
    nome: "Dado Mágico",
    dica: "RPG • Brilho roxo",
    partes: [
      { tipo: "circulo", x: 200, y: 200, r: 68, cor: "#7e22ce" },
      { tipo: "triangulo", x1: 200, y1: 152, x2: 244, y2: 228, x3: 156, y3: 228, cor: "#facc15" }
    ]
  },
  {
    nome: "Gato",
    dica: "Animal doméstico • 4 patas",
    partes: [
      { tipo: "circulo", x: 200, y: 185, r: 52, cor: "#1f2937" },
      { tipo: "triangulo", x1: 158, y1: 155, x2: 175, y2: 112, x3: 192, y3: 140, cor: "#1f2937" },
      { tipo: "triangulo", x1: 208, y1: 140, x2: 225, y2: 112, x3: 242, y3: 155, cor: "#1f2937" },
      { tipo: "circulo", x: 182, y: 178, r: 6, cor: "#facc15" },
      { tipo: "circulo", x: 218, y: 178, r: 6, cor: "#facc15" },
      { tipo: "triangulo", x1: 196, y1: 190, x2: 204, y2: 190, x3: 200, y3: 197, cor: "#f472b6" },
      { tipo: "linha", x1: 150, y1: 188, x2: 178, y2: 192, cor: "#e5e7eb", largura: 2 },
      { tipo: "linha", x1: 150, y1: 200, x2: 178, y2: 198, cor: "#e5e7eb", largura: 2 },
      { tipo: "linha", x1: 222, y1: 192, x2: 250, y2: 188, cor: "#e5e7eb", largura: 2 },
      { tipo: "linha", x1: 222, y1: 198, x2: 250, y2: 200, cor: "#e5e7eb", largura: 2 },
      { tipo: "elipse", x: 200, y: 270, rx: 44, ry: 38, cor: "#1f2937" },
      { tipo: "linha", x1: 242, y1: 285, x2: 285, y2: 235, cor: "#1f2937", largura: 10 }
    ]
  },
  {
    nome: "Cachorro",
    dica: "Melhor amigo • Late",
    partes: [
      { tipo: "circulo", x: 200, y: 185, r: 50, cor: "#b45309" },
      { tipo: "elipse", x: 152, y: 195, rx: 16, ry: 34, cor: "#78350f" },
      { tipo: "elipse", x: 248, y: 195, rx: 16, ry: 34, cor: "#78350f" },
      { tipo: "circulo", x: 183, y: 176, r: 5, cor: "#111827" },
      { tipo: "circulo", x: 217, y: 176, r: 5, cor: "#111827" },
      { tipo: "elipse", x: 200, y: 196, rx: 22, ry: 15, cor: "#fde68a" },
      { tipo: "circulo", x: 200, y: 190, r: 6, cor: "#111827" },
      { tipo: "elipse", x: 200, y: 206, rx: 6, ry: 9, cor: "#fb7185" },
      { tipo: "elipse", x: 200, y: 272, rx: 46, ry: 38, cor: "#b45309" },
      { tipo: "linha", x1: 244, y1: 265, x2: 276, y2: 240, cor: "#78350f", largura: 9 }
    ]
  },
  {
    nome: "Casa",
    dica: "Moradia • Telhado e porta",
    partes: [
      { tipo: "retangulo", x: 125, y: 190, largura: 150, altura: 115, cor: "#f8fafc" },
      { tipo: "triangulo", x1: 112, y1: 190, x2: 200, y2: 110, x3: 288, y3: 190, cor: "#dc2626" },
      { tipo: "retangulo", x: 235, y: 120, largura: 22, altura: 45, cor: "#991b1b" },
      { tipo: "retangulo", x: 182, y: 235, largura: 36, altura: 70, cor: "#78350f" },
      { tipo: "circulo", x: 211, y: 272, r: 3, cor: "#facc15" },
      { tipo: "retangulo", x: 142, y: 215, largura: 28, altura: 28, cor: "#38bdf8" },
      { tipo: "retangulo", x: 230, y: 215, largura: 28, altura: 28, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Sol",
    dica: "Estrela • Luz e calor",
    partes: [
      { tipo: "linha", x1: 200, y1: 85, x2: 200, y2: 118, cor: "#f59e0b", largura: 6 },
      { tipo: "linha", x1: 200, y1: 262, x2: 200, y2: 295, cor: "#f59e0b", largura: 6 },
      { tipo: "linha", x1: 95, y1: 190, x2: 128, y2: 190, cor: "#f59e0b", largura: 6 },
      { tipo: "linha", x1: 272, y1: 190, x2: 305, y2: 190, cor: "#f59e0b", largura: 6 },
      { tipo: "linha", x1: 126, y1: 116, x2: 150, y2: 140, cor: "#f59e0b", largura: 6 },
      { tipo: "linha", x1: 250, y1: 240, x2: 274, y2: 264, cor: "#f59e0b", largura: 6 },
      { tipo: "linha", x1: 274, y1: 116, x2: 250, y2: 140, cor: "#f59e0b", largura: 6 },
      { tipo: "linha", x1: 150, y1: 240, x2: 126, y2: 264, cor: "#f59e0b", largura: 6 },
      { tipo: "circulo", x: 200, y: 190, r: 54, cor: "#facc15" },
      { tipo: "circulo", x: 182, y: 182, r: 4, cor: "#78350f" },
      { tipo: "circulo", x: 218, y: 182, r: 4, cor: "#78350f" },
      { tipo: "linha", x1: 185, y1: 204, x2: 215, y2: 204, cor: "#78350f", largura: 4 }
    ]
  },
  {
    nome: "Árvore",
    dica: "Natureza • Tronco e copa",
    partes: [
      { tipo: "retangulo", x: 184, y: 225, largura: 32, altura: 80, cor: "#78350f" },
      { tipo: "circulo", x: 200, y: 155, r: 48, cor: "#16a34a" },
      { tipo: "circulo", x: 162, y: 180, r: 38, cor: "#22c55e" },
      { tipo: "circulo", x: 238, y: 180, r: 38, cor: "#22c55e" },
      { tipo: "circulo", x: 200, y: 190, r: 40, cor: "#15803d" }
    ]
  },
  {
    nome: "Carro",
    dica: "Transporte • 4 rodas",
    partes: [
      { tipo: "retangulo", x: 135, y: 175, largura: 125, altura: 35, cor: "#2563eb" },
      { tipo: "retangulo", x: 105, y: 205, largura: 190, altura: 45, cor: "#ef4444" },
      { tipo: "retangulo", x: 145, y: 182, largura: 48, altura: 22, cor: "#bae6fd" },
      { tipo: "retangulo", x: 202, y: 182, largura: 48, altura: 22, cor: "#bae6fd" },
      { tipo: "circulo", x: 145, y: 252, r: 22, cor: "#111827" },
      { tipo: "circulo", x: 145, y: 252, r: 10, cor: "#d1d5db" },
      { tipo: "circulo", x: 255, y: 252, r: 22, cor: "#111827" },
      { tipo: "circulo", x: 255, y: 252, r: 10, cor: "#d1d5db" }
    ]
  },
  {
    nome: "Coração",
    dica: "Símbolo • Amor e afeto",
    partes: [
      { tipo: "circulo", x: 174, y: 165, r: 34, cor: "#e11d48" },
      { tipo: "circulo", x: 226, y: 165, r: 34, cor: "#e11d48" },
      { tipo: "triangulo", x1: 142, y1: 178, x2: 258, y2: 178, x3: 200, y3: 268, cor: "#e11d48" }
    ]
  },
  {
    nome: "Estrela",
    dica: "Céu noturno • Pontas brilhantes",
    partes: [
      { tipo: "triangulo", x1: 200, y1: 95, x2: 155, y2: 185, x3: 245, y3: 185, cor: "#facc15" },
      { tipo: "triangulo", x1: 120, y1: 160, x2: 280, y2: 160, x3: 200, y3: 225, cor: "#facc15" },
      { tipo: "triangulo", x1: 150, y1: 265, x2: 200, y2: 175, x3: 250, y3: 265, cor: "#facc15" }
    ]
  },
  {
    nome: "Bola",
    dica: "Esporte • Redonda e quica",
    partes: [
      { tipo: "circulo", x: 200, y: 200, r: 62, cor: "#f8fafc" },
      { tipo: "circulo", x: 200, y: 200, r: 18, cor: "#111827" },
      { tipo: "linha", x1: 200, y1: 138, x2: 200, y2: 182, cor: "#111827", largura: 4 },
      { tipo: "linha", x1: 200, y1: 218, x2: 200, y2: 262, cor: "#111827", largura: 4 },
      { tipo: "linha", x1: 146, y1: 170, x2: 182, y2: 190, cor: "#111827", largura: 4 },
      { tipo: "linha", x1: 218, y1: 190, x2: 254, y2: 170, cor: "#111827", largura: 4 }
    ]
  },
  {
    nome: "Peixe",
    dica: "Água • Nadadeiras e escamas",
    partes: [
      { tipo: "triangulo", x1: 255, y1: 200, x2: 305, y2: 162, x3: 305, y3: 238, cor: "#f97316" },
      { tipo: "elipse", x: 195, y: 200, rx: 64, ry: 38, cor: "#fb923c" },
      { tipo: "triangulo", x1: 180, y1: 164, x2: 205, y2: 135, x3: 222, y3: 166, cor: "#f97316" },
      { tipo: "circulo", x: 152, y: 192, r: 6, cor: "#111827" },
      { tipo: "circulo", x: 150, y: 190, r: 2, cor: "#ffffff" },
      { tipo: "linha", x1: 122, y1: 204, x2: 142, y2: 204, cor: "#9a3412", largura: 3 }
    ]
  },
  {
    nome: "Pássaro",
    dica: "Voa • Asas e bico",
    partes: [
      { tipo: "elipse", x: 200, y: 205, rx: 48, ry: 34, cor: "#38bdf8" },
      { tipo: "circulo", x: 162, y: 182, r: 24, cor: "#0284c7" },
      { tipo: "triangulo", x1: 138, y1: 178, x2: 115, y2: 186, x3: 138, y3: 194, cor: "#facc15" },
      { tipo: "circulo", x: 156, y: 177, r: 4, cor: "#111827" },
      { tipo: "triangulo", x1: 246, y1: 200, x2: 288, y2: 182, x3: 282, y3: 215, cor: "#0369a1" },
      { tipo: "elipse", x: 206, y: 208, rx: 24, ry: 14, cor: "#bae6fd" }
    ]
  },
  {
    nome: "Flor",
    dica: "Jardim • Pétalas coloridas",
    partes: [
      { tipo: "linha", x1: 200, y1: 215, x2: 200, y2: 305, cor: "#16a34a", largura: 8 },
      { tipo: "elipse", x: 220, y: 265, rx: 20, ry: 10, cor: "#22c55e" },
      { tipo: "circulo", x: 200, y: 135, r: 24, cor: "#ec4899" },
      { tipo: "circulo", x: 200, y: 205, r: 24, cor: "#ec4899" },
      { tipo: "circulo", x: 165, y: 170, r: 24, cor: "#ec4899" },
      { tipo: "circulo", x: 235, y: 170, r: 24, cor: "#ec4899" },
      { tipo: "circulo", x: 200, y: 170, r: 20, cor: "#facc15" }
    ]
  },
  {
    nome: "Lua",
    dica: "Noite • Crescente e prateada",
    partes: [
      { tipo: "circulo", x: 200, y: 195, r: 58, cor: "#fde047" },
      { tipo: "circulo", x: 224, y: 182, r: 50, cor: "#0f172a" }
    ]
  },
  {
    nome: "Foguete",
    dica: "Espaço • Sobe rápido",
    partes: [
      { tipo: "triangulo", x1: 165, y1: 225, x2: 135, y2: 265, x3: 172, y3: 255, cor: "#ef4444" },
      { tipo: "triangulo", x1: 235, y1: 225, x2: 265, y2: 265, x3: 228, y3: 255, cor: "#ef4444" },
      { tipo: "triangulo", x1: 182, y1: 252, x2: 200, y2: 298, x3: 218, y3: 252, cor: "#f97316" },
      { tipo: "retangulo", x: 172, y: 145, largura: 56, altura: 108, cor: "#f8fafc" },
      { tipo: "triangulo", x1: 172, y1: 145, x2: 200, y2: 92, x3: 228, y3: 145, cor: "#dc2626" },
      { tipo: "circulo", x: 200, y: 185, r: 16, cor: "#38bdf8" }
    ]
  },
  {
    nome: "Pizza",
    dica: "Comida • Fatia triangular",
    partes: [
      { tipo: "triangulo", x1: 135, y1: 125, x2: 265, y2: 125, x3: 200, y3: 285, cor: "#facc15" },
      { tipo: "retangulo", x: 132, y: 112, largura: 136, altura: 18, cor: "#d97706" },
      { tipo: "circulo", x: 182, y: 158, r: 9, cor: "#dc2626" },
      { tipo: "circulo", x: 218, y: 165, r: 9, cor: "#dc2626" },
      { tipo: "circulo", x: 198, y: 210, r: 9, cor: "#dc2626" },
      { tipo: "circulo", x: 172, y: 192, r: 5, cor: "#16a34a" },
      { tipo: "circulo", x: 220, y: 198, r: 5, cor: "#16a34a" }
    ]
  },
  {
    nome: "Hambúrguer",
    dica: "Lanche • Pão e recheio",
    partes: [
      { tipo: "retangulo", x: 130, y: 235, largura: 140, altura: 24, cor: "#d97706" },
      { tipo: "retangulo", x: 134, y: 215, largura: 132, altura: 18, cor: "#78350f" },
      { tipo: "triangulo", x1: 132, y1: 215, x2: 268, y2: 215, x3: 200, y3: 232, cor: "#facc15" },
      { tipo: "retangulo", x: 128, y: 205, largura: 144, altura: 10, cor: "#22c55e" },
      { tipo: "elipse", x: 200, y: 175, rx: 70, ry: 30, cor: "#f59e0b" },
      { tipo: "circulo", x: 175, y: 166, r: 3, cor: "#fef3c7" },
      { tipo: "circulo", x: 205, y: 160, r: 3, cor: "#fef3c7" },
      { tipo: "circulo", x: 228, y: 168, r: 3, cor: "#fef3c7" }
    ]
  },
  {
    nome: "Sorvete",
    dica: "Doce gelado • Casquinha e bola",
    partes: [
      { tipo: "triangulo", x1: 158, y1: 195, x2: 242, y2: 195, x3: 200, y3: 295, cor: "#d97706" },
      { tipo: "circulo", x: 178, y: 178, r: 26, cor: "#f472b6" },
      { tipo: "circulo", x: 222, y: 178, r: 26, cor: "#a855f7" },
      { tipo: "circulo", x: 200, y: 152, r: 30, cor: "#fb7185" },
      { tipo: "circulo", x: 200, y: 122, r: 8, cor: "#dc2626" }
    ]
  },
  {
    nome: "Espada",
    dica: "Arma • Lâmina e guarda",
    partes: [
      { tipo: "retangulo", x: 191, y: 115, largura: 18, altura: 125, cor: "#cbd5e1" },
      { tipo: "triangulo", x1: 191, y1: 115, x2: 200, y2: 82, x3: 209, y3: 115, cor: "#e2e8f0" },
      { tipo: "retangulo", x: 162, y: 238, largura: 76, altura: 14, cor: "#eab308" },
      { tipo: "retangulo", x: 194, y: 252, largura: 12, altura: 34, cor: "#78350f" },
      { tipo: "circulo", x: 200, y: 290, r: 9, cor: "#eab308" }
    ]
  },
  {
    nome: "Escudo",
    dica: "Defesa • Proteção",
    partes: [
      { tipo: "retangulo", x: 145, y: 125, largura: 110, altura: 85, cor: "#2563eb" },
      { tipo: "triangulo", x1: 145, y1: 210, x2: 255, y2: 210, x3: 200, y3: 285, cor: "#1d4ed8" },
      { tipo: "retangulo", x: 192, y: 135, largura: 16, altura: 115, cor: "#facc15" },
      { tipo: "retangulo", x: 155, y: 172, largura: 90, altura: 16, cor: "#facc15" }
    ]
  },
  {
    nome: "Coroa",
    dica: "Realeza • Ouro e joias",
    partes: [
      { tipo: "retangulo", x: 135, y: 215, largura: 130, altura: 28, cor: "#eab308" },
      { tipo: "triangulo", x1: 135, y1: 215, x2: 142, y2: 145, x3: 175, y3: 215, cor: "#facc15" },
      { tipo: "triangulo", x1: 170, y1: 215, x2: 200, y2: 130, x3: 230, y3: 215, cor: "#facc15" },
      { tipo: "triangulo", x1: 225, y1: 215, x2: 258, y2: 145, x3: 265, y3: 215, cor: "#facc15" },
      { tipo: "circulo", x: 165, y: 229, r: 6, cor: "#ef4444" },
      { tipo: "circulo", x: 200, y: 229, r: 7, cor: "#22c55e" },
      { tipo: "circulo", x: 235, y: 229, r: 6, cor: "#3b82f6" }
    ]
  }
];
