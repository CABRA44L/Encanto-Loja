// Produtos, preços, fotos e WhatsApp. Edite aqui.
const CATALOGO = {
  "versao": 1,
  "loja": {
    "whatsapp": "5581973454550",
    "titulo": "Tudo para escrever, riscar e organizar.",
    "texto": "Ímãs de geladeira, cadernos brochura, cartões com mini lixa de unha e etiquetas escolares personalizadas. Toque no produto para ver as fotos e fazer o seu pedido pelo WhatsApp."
  },
  "produtos": [
    {
      "preco": "",
      "pedido": "um ímã de geladeira personalizado (bloco)",
      "proporcao": "",
      "fotos": [],
      "tituloOpcoes": "",
      "opcoes": [],
      "incluso": [],
      "comparativo": "",
      "campos": [],
      "id": "bloco",
      "nome": "Bloco ímã de geladeira",
      "categoria": "Ímã de geladeira",
      "descricao": "Ímã em formato de bloco de anotações.",
      "emoji": "📝",
      "cor": "#fff3b8"
    },
    {
      "preco": "",
      "pedido": "um ímã de geladeira personalizado (foto)",
      "proporcao": "",
      "fotos": [],
      "tituloOpcoes": "",
      "opcoes": [],
      "incluso": [],
      "comparativo": "",
      "campos": [],
      "id": "foto",
      "nome": "Foto ímã de geladeira",
      "categoria": "Ímã de geladeira",
      "descricao": "Ímã com a sua foto.",
      "emoji": "🖼️",
      "cor": "#d6e6ff"
    },
    {
      "preco": "",
      "pedido": "um ímã de geladeira personalizado (calendário)",
      "proporcao": "",
      "fotos": [],
      "tituloOpcoes": "",
      "opcoes": [],
      "incluso": [],
      "comparativo": "",
      "campos": [],
      "id": "calendario",
      "nome": "Calendário ímã de geladeira",
      "categoria": "Ímã de geladeira",
      "descricao": "Calendário em ímã para a geladeira.",
      "emoji": "📅",
      "cor": "#ffd9d6"
    },
    {
      "preco": "",
      "pedido": "",
      "proporcao": "3 / 2",
      "fotos": [
        "imagens/caderno-fotos-1.jpg",
        "imagens/caderno-fotos-2.jpg",
        "imagens/caderno-fotos-3.jpg",
        "imagens/caderno-fotos-4.jpg",
        "imagens/caderno-fotos-5.jpg",
        "imagens/caderno-fotos-6.jpg",
        "imagens/caderno-fotos-7.jpg",
        "imagens/caderno-fotos-8.jpg"
      ],
      "tituloOpcoes": "Escolha o tamanho",
      "opcoes": [
        {
          "rotulo": "Grande",
          "detalhe": "",
          "extra": "",
          "destaque": "",
          "mensagem": "caderno brochura grande",
          "itens": []
        },
        {
          "rotulo": "Pequeno",
          "detalhe": "",
          "extra": "",
          "destaque": "",
          "mensagem": "caderno brochura pequeno",
          "itens": []
        }
      ],
      "incluso": [],
      "comparativo": "",
      "campos": [
        {
          "tipo": "texto",
          "rotulo": "Qual o tema escolhido?",
          "exemplo": "Ex.: unicórnio, dinossauros, futebol",
          "dica": "Fazemos qualquer tema!",
          "prefixo": "Tema",
          "obrigatorio": true,
          "aviso": "Escreva o tema que você quer."
        },
        {
          "tipo": "texto",
          "rotulo": "Qual o nome da criança que vai no caderno?",
          "exemplo": "Ex.: Maria Clara",
          "dica": "",
          "prefixo": "Nome da criança",
          "obrigatorio": true,
          "aviso": "Escreva o nome da criança."
        },
        {
          "tipo": "texto",
          "rotulo": "Qual a série ou turma?",
          "exemplo": "Ex.: 3º ano B",
          "dica": "",
          "prefixo": "Série/turma",
          "obrigatorio": true,
          "aviso": "Escreva a série ou turma da criança."
        },
        {
          "tipo": "marcar",
          "rotulo": "Quero incluir também etiquetas no pedido",
          "prefixo": "Quero também",
          "valor": "etiquetas"
        }
      ],
      "id": "caderno",
      "nome": "Caderno brochura",
      "categoria": "Cadernos",
      "descricao": "Capa dura, folhas pautadas.",
      "emoji": "📓",
      "cor": "#fbd5e2"
    },
    {
      "preco": "A partir de R$ 0,80 cada",
      "pedido": "",
      "proporcao": "",
      "fotos": [],
      "tituloOpcoes": "Escolha a quantidade",
      "opcoes": [
        {
          "rotulo": "20 unidades",
          "detalhe": "R$ 20,00",
          "extra": "R$ 1,00 cada",
          "destaque": "",
          "mensagem": "20 unidades de cartão personalizado com mini lixa de unha ({preco})",
          "itens": []
        },
        {
          "rotulo": "30 unidades",
          "detalhe": "R$ 27,00",
          "extra": "R$ 0,90 cada",
          "destaque": "",
          "mensagem": "30 unidades de cartão personalizado com mini lixa de unha ({preco})",
          "itens": []
        },
        {
          "rotulo": "50 unidades",
          "detalhe": "R$ 40,00",
          "extra": "R$ 0,80 cada",
          "destaque": "Melhor custo-benefício",
          "mensagem": "50 unidades de cartão personalizado com mini lixa de unha ({preco})",
          "itens": []
        }
      ],
      "incluso": [
        "Arte personalizada com a sua marca ou assinatura",
        "Mini lixas em cores variadas",
        "Já vai embalado em saquinho individual, pronto para entregar"
      ],
      "comparativo": "",
      "campos": [
        {
          "tipo": "texto",
          "rotulo": "Qual nome ou logo você quer na arte?",
          "exemplo": "Ex.: Studio da Ana",
          "dica": "Se for uma logo, escreva \"logo\" e envie a imagem na conversa do WhatsApp.",
          "prefixo": "Nome/logo na arte",
          "obrigatorio": true,
          "aviso": "Escreva o nome ou a logo que vai na arte."
        }
      ],
      "id": "lixa",
      "nome": "Cartão personalizado com mini lixa de unha",
      "categoria": "Cartões",
      "descricao": "Cartão com a sua marca e uma mini lixa de unha, já embalado.",
      "emoji": "💅",
      "cor": "#ecd9ff"
    },
    {
      "preco": "A partir de R$ 15,00",
      "pedido": "",
      "proporcao": "1328 / 1925",
      "fotos": ["imagens/catalogo-etiquetas.jpg"],
      "tituloOpcoes": "Escolha o kit",
      "opcoes": [
        {
          "rotulo": "Kit Mini",
          "detalhe": "R$ 15,00",
          "extra": "27 etiquetas",
          "destaque": "",
          "mensagem": "o Kit Mini de etiquetas escolares personalizadas ({extra}, {preco})",
          "itens": [
            "4 grandes (7x5 cm) – cadernos e livros",
            "8 médias (4x5 cm) – estojo, cola e régua",
            "15 pequenas (4x3 cm) – lápis, borracha e apontador"
          ]
        },
        {
          "rotulo": "Kit Essencial",
          "detalhe": "R$ 25,00",
          "extra": "54 etiquetas",
          "destaque": "⭐ Mais vendido",
          "mensagem": "o Kit Essencial de etiquetas escolares personalizadas ({extra}, {preco})",
          "itens": [
            "8 grandes (7x5 cm) – cadernos e livros",
            "16 médias (4x5 cm) – estojo, cola e régua",
            "30 pequenas (4x3 cm) – lápis, borracha e apontador"
          ]
        },
        {
          "rotulo": "Kit Completo",
          "detalhe": "R$ 45,00",
          "extra": "108 etiquetas",
          "destaque": "",
          "mensagem": "o Kit Completo de etiquetas escolares personalizadas ({extra}, {preco})",
          "itens": [
            "16 grandes (7x5 cm) – cadernos e livros",
            "32 médias (4x5 cm) – estojo, cola e régua",
            "60 pequenas (4x3 cm) – lápis, borracha e apontador"
          ]
        }
      ],
      "incluso": [
        "Laminação protetora",
        "Alta durabilidade",
        "Fazemos qualquer tema!"
      ],
      "comparativo": "O que vem em cada kit",
      "campos": [
        {
          "tipo": "texto",
          "rotulo": "Qual o tema escolhido?",
          "exemplo": "Ex.: unicórnio, dinossauros, futebol",
          "dica": "Fazemos qualquer tema!",
          "prefixo": "Tema",
          "obrigatorio": true,
          "aviso": "Escreva o tema que você quer."
        },
        {
          "tipo": "texto",
          "rotulo": "Qual o nome da criança que vai nas etiquetas?",
          "exemplo": "Ex.: Maria Clara",
          "dica": "",
          "prefixo": "Nome da criança",
          "obrigatorio": true,
          "aviso": "Escreva o nome da criança."
        },
        {
          "tipo": "texto",
          "rotulo": "Qual a série ou turma?",
          "exemplo": "Ex.: 3º ano B",
          "dica": "",
          "prefixo": "Série/turma",
          "obrigatorio": true,
          "aviso": "Escreva a série ou turma da criança."
        },
        {
          "tipo": "marcar",
          "rotulo": "Quero incluir também cadernos no pedido",
          "prefixo": "Quero também",
          "valor": "cadernos"
        }
      ],
      "id": "etiquetas",
      "nome": "Etiquetas escolares personalizadas",
      "categoria": "Etiquetas",
      "descricao": "Identifique todo o material escolar com muito capricho. Fazemos qualquer tema!",
      "emoji": "🏷️",
      "cor": "#d9f5dc"
    }
  ]
};
