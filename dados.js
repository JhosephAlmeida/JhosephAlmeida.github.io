/* TUDO O QUE VOCÊ TROCA FICA AQUI.
   Escreva entre as aspas, salve e recarregue a página.
   O que ficar vazio não aparece no site publicado. */

const DADOS = {

  nome: "Jhoseph Almeida",
  foto: "videos/eu.jpg",      // na pasta "videos"

  // Texto entre os acentos graves (`). Linha em branco separa os parágrafos.
  sobre: `Sou o Jhoseph, seu futuro editor de vídeo.

Trabalho com Reels e vídeos de venda para profissionais e criadores de conteúdo. Penso a edição a partir da mensagem de cada vídeo, porque explicar uma ideia é bem diferente de apresentar um produto.

Meu objetivo é tornar seu conteúdo mais claro e envolvente, preservando sua identidade e a maneira como você se comunica.`,

  whatsapp: "66999306835",          // só números, com DDD
  instagram: "@jhoseph.editor",
  tiktok: "",       // opcional
  email: "",        // opcional

  /* VÍDEOS, na ordem em que aparecem. Para somar um, copie um bloco. Para tirar, apague o bloco.
     tipo:    o nome embaixo do quadro
     detalhe: opcional, uma linha menor embaixo do nome
     video:   arquivo da pasta "videos" ou link do YouTube, TikTok ou Vimeo
     previa:  opcional, trecho curto e leve que roda sem som no quadro
     capa:    só para link do TikTok ou do Vimeo. Uma imagem em pé, "videos/capa.jpg"  */

  videos: [
    { tipo: "Discurso em evento",
      video: "videos/discurso.mp4", previa: "videos/discurso-previa.mp4" },

    { tipo: "Comparação de produtos",
      video: "videos/kaiak.mp4", previa: "videos/kaiak-previa.mp4" },

    { tipo: "Vídeo para VTuber",
      video: "videos/vtuber.mp4", previa: "videos/vtuber-previa.mp4" },

    { tipo: "Promoção de loja",
      video: "videos/mesas.mp4", previa: "videos/mesas-previa.mp4" },

    { tipo: "Apresentação de produto",
      video: "videos/ilia.mp4", previa: "videos/ilia-previa.mp4" },

    { tipo: "Antes e depois",
      video: "videos/antes-e-depois.mp4", previa: "videos/antes-e-depois-previa.mp4" }
  ]
};
