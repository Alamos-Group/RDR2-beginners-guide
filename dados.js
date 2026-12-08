/* Dados do guia de RDR2.
   pin: [x, y, categoria, aproximado?]  -> pixels no mapa de 8192 x 5663
   g:   páginas do guia oficial (numeração do livro)
   v:   [vídeo, segundo em que o assunto começa]
   cap:   capítulo em que fica disponível (7 = epílogo; sem isso vale 2)
   rota:  tesouro em etapas; o último subitem é o tesouro (livre: mapas em qualquer ordem)
   seq:   subitens que devem ser feitos em ordem
   perde: missão perdível / sp: página do guia com spoilers
   varios: vários pontos possíveis / r: sites de referência
   opt: opcional, não conta no progresso
   atr:  cavalos (de RDR2.cavalos) cujos atributos aparecem no item (nos capítulos, só no cartão do mapa)
   need: quantos subitens bastam para concluir o item
   extra (na seção): curiosidades, não contam no progresso geral */
window.RDR2 = {
  mapa: { src: 'mapa/rdr2-complete-map.jpeg', w: 8192, h: 5663 },

  videos: {
    A: { id: 'NtYAMkXLy9A', nome: '5 coisas no Cap. 2' },
    B: { id: 'RSia6-5jTqE', nome: 'Rota de Rhodes' },
    C: { id: 'ZsR-qOadrAw', nome: '8 coisas primeiro' },
    D: { id: '5NxcRwYn-8M', nome: '10 itens' },
    E: { id: 'ZLY4cB4Tf-0', nome: '15 armas' },
    F: { id: 'NRhcWP_-Ep8', nome: 'Guia de caça' },
    G: { id: 'tim-a1eR3eE', nome: '7 cavalos de elite' },
    H: { id: 'oNSG5xx--pg', nome: 'Fox Trotter fácil' },
    I: { id: 'dAQg-ZI5Gl0', nome: 'Revólver do Otis' },
    J: { id: 'a51xucCEoV0', nome: '3 amuletos' },
    K: { id: 'ov5y7l_L5I8', nome: 'Árabe rajado' },
    L: { id: 'sk4IxFOMMxQ', nome: 'Flecha de caça pequena' },
    R: { url: 'https://www.instagram.com/reel/DfYMZJMO3SD/', nome: 'Reel 6 barras' },
    S: { url: 'https://www.instagram.com/reel/DeVLwlVOste/', nome: 'Reel Shady Belle' },
    T: { url: 'https://www.instagram.com/reel/DfzovOHq94j/', nome: 'Reel montanha' },
    U: { url: 'https://www.instagram.com/reel/DfIRTBrTaLd/', nome: 'Reel Elemental' },
    W: { url: 'https://www.instagram.com/reel/DeE7Thihmyu/', nome: 'Reel Andaluz' },
    X: { url: 'https://www.instagram.com/reel/DfJT_UQzuBm/', nome: 'Reel High Stakes' },
    M: { id: '-iTp0-MyL90', nome: 'Talismã Presa de Javali' }
  },

  /* sites consultados; use a chave no campo r do item */
  sites: {
    gr: ['GamesRadar', 'https://gamesradar.com/red-dead-redemption-2-strange-statues-puzzle-location-solution'],
    ft: ['Fórum RDR2.org', 'https://www.rdr2.org/forums/topic/8588-shark-tooth-trinket/'],
    am: ['RDR2.org: amuletos', 'https://www.rdr2.org/guides/trinkets-talismans-perks-guide'],
    lr: ['RDR2.org', 'https://www.rdr2.org/guides/landmark-of-riches-treasure-hunt/'],
    el: ['RDR2.org', 'https://www.rdr2.org/guides/elemental-trail-treasure-hunt/'],
    cm: ['RDR2.org', 'https://www.rdr2.org/guides/chick-matthews-treasure-map-guide/'],
    de: ['RDR2.org', 'https://www.rdr2.org/guides/red-dead-redemption-2-special-edition-content-guide/'],
    hl: ['Red Dead Wiki', 'https://reddead.fandom.com/wiki/High_and_Low_Finance'],
    tp: ['TposeGaming', 'https://tposegaming.com/rdr2-the-elemental-trail-map-1/'],
    bx: ['Bloxodes', 'https://bloxodes.com/wiki/red-dead-redemption-2/treasure-hunts'],
    gb: ['GTABoss', 'https://www.gtaboss.gg/red-dead/collectibles/rdr2-treasure-maps'],
    pp: ['PowerPyx: trapaças', 'https://www.powerpyx.com/red-dead-redemption-2-cheats/'],
    pg: ['PCGamesN: trapaças', 'https://www.pcgamesn.com/red-dead-redemption-2/rdr2-cheats-pc']
  },

  /* nome, vida, fôlego, velocidade, aceleração e manejo INICIAIS. Guia, páginas 136 a 139; os quatro últimos são do Bloxodes.
     A tela mostra o valor final: inicial + ganho, até 10 (vínculo 4; melhor estribo; corridas, só na velocidade) */
  ganho: [3, 3, 3, 2],
  cavalos: {
    arabeBranco: ['Árabe branco', 5, 5, 6, 6, 'Elite'],
    arabePreto:  ['Árabe preto', 6, 6, 6, 6, 'Elite'],
    mft:         ['Missouri Fox Trotter', 5, 6, 7, 5, 'Padrão'],
    turcomeno:   ['Turcomeno', 7, 5, 6, 5, 'Padrão'],
    arabeRajado: ['Árabe rajado distorcido', 3, 5, 6, 4, 'Elite'],
    perlino:     ['Andaluz perlino', 7, 5, 3, 3, 'Padrão'],
    buell:       ['Buell', 6, 6, 5, 5, 'Padrão'],
    puroSangue:  ['Puro-sangue preto malhado', 3, 3, 7, 5, 'Corrida']
  },

  categorias: {
    mapa:   { nome: 'Mapas do tesouro', icone: '🗺️', cor: '#a8480f' },
    ouro:   { nome: 'Ouro',           icone: '💰', cor: '#d49b27' },
    arma:   { nome: 'Armas',          icone: '🔫', cor: '#b92522' },
    caca:   { nome: 'Caça e amuletos', icone: '🦌', cor: '#2d6a3e' },
    cavalo: { nome: 'Cavalos',        icone: '🐎', cor: '#6b3fa0' },
    item:   { nome: 'Itens e tônicos', icone: '🧪', cor: '#245c8f' },
    loja:   { nome: 'Lojas',          icone: '🏪', cor: '#5b4a36' },
    deluxe: { nome: 'Versão Deluxe',  icone: '⭐', cor: '#1f6f78' },
    receita: { nome: 'Receitas',      icone: '📜', cor: '#5e7d1e' },
    trapaca: { nome: 'Trapaças',      icone: '🃏', cor: '#3b3b3b' },
    curio:  { nome: 'Curiosidades',   icone: '🔎', cor: '#b03a72' }
  },

  secoes: [
    {
      id: 's1', titulo: 'Destravar o básico',
      desc: 'Missões da história que liberam sistemas importantes. O fluxograma completo do capítulo está na página 38 do guia.',
      itens: [
        { id: 'urso', t: 'Procurado por um ego ferido (Hosea)', d: 'Libera os estábulos, a troca de sela e a caça ao Cervo Lendário.', g: [46, 38], v: [['D', 425]] },
        { id: 'strauss', t: 'Agiotagem e outros pecados I e II (Strauss)', d: 'Libera o livro de contas, onde você compra as melhorias do acampamento.', g: [45, 143], v: [['D', 268]] },
        { id: 'espinhas', t: 'O sustento da América (Hosea)', d: 'Libera o receptador de carroças no Rancho Emerald.', g: [49], pin: [6232, 2245, 'loja'] },
        { id: 'vapor4', t: 'A todo vapor IV (John)', d: 'Permite marcar o ponto exato do tiro nos Olhos da Morte. Ajuda muito na caça.', g: [50], v: [['F', 520]] },
        { id: 'pesca', t: 'Aprendendo a pescar (Abigail)', d: 'Libera a pesca e os desafios de sobrevivente.', g: [52, 163] },
        { id: 'coldre', seq: 1, t: 'Coldre duplo sem soltar o Micah', d: 'Dá para usar duas armas curtas antes da missão do Micah.', g: [173, 314], v: [['A', 670], ['D', 933], ['C', 699]], sub: [
          { id: 'coldre1', t: 'Esfolar 3 veados (Mestre Caçador 1)', d: 'Um deles você já esfolou no Capítulo 1.' },
          { id: 'coldre2', t: 'Comprar o coldre no armadilheiro perto da Estação Riggs', d: 'Criação > Equipamento reforçado > Mestre Caçador. Custa $18.', pin: [4426, 2851, 'loja'], v: [['A', 724]] }
        ] }
      ]
    },
    {
      id: 'dx', titulo: 'Versão Deluxe',
      desc: 'O que a sua edição traz a mais na história. Nas lojas ela aparece como Special ou Ultimate, e as duas têm os mesmos itens.',
      itens: [
        { id: 'dx-armas', r: ['de'], t: 'Três armas grátis no armeiro', d: 'Aparecem de graça no catálogo de qualquer armeiro.', pin: [4969, 1863, 'deluxe'], sub: [
          { id: 'dx-volcanic', t: 'Pistola Volcanic', g: [293] },
          { id: 'dx-antipragas', t: 'Carabina antipragas', g: [294] },
          { id: 'dx-pump', t: 'Escopeta pump-action', g: [296] }
        ] },
        { id: 'dx-cavalo', atr: ['puroSangue'], r: ['de'], t: 'Puro-sangue preto malhado grátis', d: 'Em qualquer estábulo, depois de "Procurado por um ego ferido". Vem com a sela Nuevo Paraiso.', pin: [4901, 1860, 'deluxe'] },
        { id: 'dx-banco', r: ['hl'], t: 'Assalto ao banco de Rhodes', cap: 4, perde: 1, d: 'Missão "Altos e baixos financeiros". Fale com o Charles no acampamento antes de fazer "Pais americanos II". Se perder, dá para jogar depois pelo menu de pausa.', pin: [6165, 3420, 'deluxe', 1], g: [183] },
        { id: 'dx-twin', t: 'Esconderijo da gangue Del Lobo', cap: 7, d: 'Em Twin Rocks, a noroeste de Armadillo. Elimine todos e pegue o dinheiro guardado.', pin: [2219, 4033, 'deluxe'], g: [218] },
        { id: 'dx-bonus', r: ['de'], opt: 1, t: 'Bônus que já vêm ligados', d: 'Núcleos reforçados, mais dinheiro em assaltos com a gangue e na venda de caça, e desconto nas melhorias do acampamento.' },
        { id: 'dx-traje', r: ['de'], t: 'Traje Pistoleiro de Nuevo Paraiso', d: 'No baú ao pé da cama do Arthur, no acampamento. É só visual.' },
        { id: 'dx-aguia', r: ['de'], t: 'Talismã Garra de Águia', d: 'No mesmo baú do traje. Olhos de Águia duram 5 segundos a mais.', g: [313] },
        { id: 'dx-iguana', t: 'Amuleto Escama de Iguana', d: 'Já fica na bolsa, na aba de equipamentos. Você recebe 10% menos dano a cavalo.', g: [313] }
      ]
    },
    {
      id: 's2', titulo: 'Dinheiro: barras de ouro',
      desc: 'Cada barra rende cerca de $500 no receptador.',
      itens: [
        { id: 'limpany', t: 'Limpany: 1 barra', d: 'Na antiga delegacia queimada, em um cofre embaixo da mesa. Vem junto a receita do Estimulante Equino Especial.', pin: [4920, 2562, 'ouro'], g: [257], v: [['D', 122], ['C', 105]] },
        { id: 'trem', t: 'Trem descarrilado: 2 barras', d: 'No vagão caído sob a ponte, perto de Cotorra Springs. Siga o caminho do vídeo e saqueie as joias dos outros vagões.', pin: [5205, 1161, 'ouro'], g: [250, 214], v: [['D', 139], ['C', 114]] },
        { id: 'estatuas', r: ['gr'], t: 'Estátuas Estranhas: 3 barras', d: 'A entrada da caverna é uma fenda na rocha, pelo lado oeste. Aperte só os botões das estátuas com 2, 3, 5 e 7 dedos, nessa ordem.', pin: [5787, 1005, 'ouro'], g: [251], v: [['D', 163], ['C', 129]] },
        { id: 'vender', t: 'Vender no receptador de Rhodes', d: 'Já fica aberto no começo do Capítulo 2.', pin: [6158, 3299, 'loja'], g: [326], v: [['D', 207], ['C', 209]] }
      ]
    },
    {
      id: 'st', titulo: 'Mapas do tesouro',
      desc: 'Cada mapa leva ao próximo, então siga os números. "Ver rota" mostra o caminho inteiro no mapa.',
      itens: [
        { id: 'jack', r: ['bx', 'gb'], t: 'Gangue Jack Hall: 2 barras de ouro', rota: { n: 'Jack Hall', c: '#a8480f' }, g: [196], v: [['C', 173]], sub: [
          { id: 'jack1', t: 'Comprar o mapa do Maximo', d: 'A oeste da Estação Flatneck. Ele pede $10; recuse e o preço cai para $5.', pin: [4744, 2700, 'mapa'] },
          { id: 'jack2', t: "Caliban's Seat", d: 'Desça pelas beiradas do penhasco até uma fenda na parede.', pin: [4913, 2231, 'mapa', 1] },
          { id: 'jack3', t: 'Cotorra Springs', d: 'No monte de pedras do meio, perto dos gêiseres.', pin: [5286, 1075, 'mapa', 1] },
          { id: 'jack4', t: "Ilhota em O'Creagh's Run", d: 'Nade até ela e procure embaixo de uma pedra.', pin: [6372, 1372, 'mapa', 1] }
        ] },
        { id: 'marcos', r: ['lr', 'bx', 'gb'], t: 'Marcos da Riqueza: 6 barras de ouro', d: 'É o tesouro do reel e o que mais paga. Em inglês, Landmarks of Riches.', rota: { n: 'Marcos', c: '#2d6a3e' }, v: [['R']], sub: [
          { id: 'marcos1', t: 'Obelisco a oeste de Owanjila', d: 'Examine a placa.', pin: [2980, 2547, 'mapa'] },
          { id: 'marcos2', t: 'Igrejinha perto de Lakay', pin: [6975, 2993, 'mapa'] },
          { id: 'marcos3', t: 'Casa na colina, ao norte da Estação Bacchus', pin: [5726, 1085, 'mapa'] },
          { id: 'marcos4', t: 'Árvore oca em Bolger Glade', pin: [6296, 3817, 'mapa', 1] },
          { id: 'marcos5', t: 'Relógio de sol no Monte Shann', pin: [3567, 2389, 'mapa', 1] }
        ] },
        { id: 'veneno', r: ['bx', 'gb'], t: 'Trilha Venenosa: 4 barras de ouro', d: 'No registro do jogo é o "Tesouro de Trilha Venenosa". Em inglês, Poisonous Trail.', rota: { n: 'Venenosa', c: '#6b3fa0' }, g: [344, 345], sub: [
          { id: 'veneno1', t: 'Cabana do lago Cairn', d: 'Cofre embaixo da cama.', pin: [4465, 825, 'mapa'] },
          { id: 'veneno2', t: 'Face Rock', d: 'Pedra em forma de rosto, a oeste de Ringneck Creek. O mapa está em um tronco oco atrás do morro.', pin: [5975, 2925, 'mapa', 1] },
          { id: 'veneno3', t: 'Monte da Serpente (Serpent Mound)', d: 'Buraco no olho da serpente, perto de Van Horn.', pin: [7193, 2122, 'mapa'] },
          { id: 'veneno4', t: 'Caverna atrás da cachoeira de Elysian Pool', d: 'Leve a lanterna. O caminho dentro da caverna está na página 345.', pin: [6936, 1698, 'mapa'] }
        ] },
        { id: 'esboco', r: ['bx', 'gb'], t: 'Sketched Map: lingote de ouro', rota: { n: 'Sketched', c: '#245c8f' }, sub: [
          { id: 'esboco1', t: 'Chaminé de Reed Cottage', d: 'Ao norte de Annesburg.', pin: [7297, 1187, 'mapa'] },
          { id: 'esboco2', t: 'Crista a noroeste de Elysian Pool', d: 'Ache a árvore com um X e procure nas pedras ao lado.', pin: [6862, 1690, 'mapa', 1] }
        ] },
        { id: 'chick', r: ['cm'], t: 'Mapa do Tesouro do Chick: $35', d: 'Faz parte da missão Agiotagem e outros pecados, do Strauss. O dinheiro é a dívida do Chick Matthews.', rota: { n: 'Chick', c: '#75620f' }, g: [45], sub: [
          { id: 'chick1', t: 'Pegar o mapa do Chick Matthews', d: 'Na Fazenda Guthrie. Ele foge a cavalo: lace e reviste.', pin: [6006, 2077, 'mapa'] },
          { id: 'chick2', t: "Árvore grande ao norte de Hani's Bethel", d: 'Examine o buraco no tronco.', pin: [6256, 1777, 'mapa'] }
        ] },
        { id: 'otis', r: ['bx', 'gb'], t: 'Mapa rasgado: revólver de Otis Miller', d: 'As duas metades já podem ser pegas agora, em qualquer ordem. O tesouro só no epílogo.', rota: { n: 'Otis Miller', c: '#8a1f4d', livre: 1 }, g: [341], sub: [
          { id: 'otis1', t: 'Metade na cabana de Manito Glade', d: 'Na mesinha ao lado da janela. Cuidado: é a casa do eremita da escopeta rara.', pin: [7433, 1119, 'mapa'], v: [['I', 66]] },
          { id: 'otis2', t: 'Metade na cabana do extremo oeste', d: 'Na gaveta da mesa de cabeceira. A moradora e os cães atacam.', pin: [3283, 1567, 'mapa'], v: [['I', 15]] },
          { id: 'otis3', t: 'Caverna em Rattlesnake Hollow', d: 'No baú, logo na entrada.', cap: 7, pin: [1890, 4062, 'mapa'], v: [['I', 94]] }
        ] },
        { id: 'alto', r: ['bx', 'gb'], t: 'High Stakes: 3 barras de ouro', v: [['X']], cap: 3, rota: { n: 'High Stakes', c: '#9b1b18' }, g: [197], sub: [
          { id: 'alto1', t: 'Pegar o mapa do homem com binóculo', d: 'Encontro aleatório: ele pode aparecer em qualquer um destes 11 pontos. Derrube ou lace o homem rápido, antes que ele fuja.', varios: [[4231, 2232], [4158, 2226], [4231, 2343], [4320, 2154], [3945, 2537], [4382, 2737], [4713, 2315], [5223, 2149], [5324, 2593], [5755, 2499], [5811, 2015]] },
          { id: 'alto2', t: 'Atrás da cachoeira Cumberland Falls', pin: [4392, 2129, 'mapa'] },
          { id: 'alto3', t: 'Tronco sobre o gelo em Barrow Lagoon', pin: [4444, 1218, 'mapa'] },
          { id: 'alto4', t: 'Penhasco a sudoeste da Estação Bacchus', d: 'Siga a beirada até uma fenda baixa.', pin: [5450, 1268, 'mapa', 1] }
        ] },
        { id: 'elemental', r: ['el', 'bx', 'gb'], t: 'Elemental Trail: 1 barra e um amuleto', d: 'O amuleto é o Bico de Corvo.', v: [['U']], cap: 7, rota: { n: 'Elemental', c: '#0f6d6d' }, sub: [
          { id: 'elemental1', t: 'Corpo pendurado perto do Sea of Coronado', d: 'Atire na corda para o corpo cair e pegue o mapa.', pin: [445, 5178, 'mapa'], r: ['tp'] },
          { id: 'elemental2', t: 'Lareira da casa em ruínas de Greenhollow', pin: [3106, 4844, 'mapa'] },
          { id: 'elemental3', t: 'Aqueduto de madeira em Benedict Point', pin: [1296, 5015, 'mapa'] },
          { id: 'elemental4', t: "Cemitério de Coot's Chapel", d: 'Procure no túmulo com a cruz de madeira.', pin: [2695, 4575, 'mapa', 1] }
        ] },
        { id: 'morts', r: ['bx', 'gb'], t: 'Le Trésor des Morts', opt: 1, d: 'Só aparece em jogos com o bônus de pré-venda.', rota: { n: 'Trésor', c: '#4d4d4d' }, g: [198], sub: [
          { id: 'morts1', t: 'Delegacia de Limpany', d: 'Ao lado de um dos corpos.', pin: [4920, 2562, 'mapa'] },
          { id: 'morts2', t: 'Passagem subterrânea na ferrovia de Saint Denis', pin: [6935, 3545, 'mapa', 1] },
          { id: 'morts3', t: 'Mausoléu com vitral no cemitério de Saint Denis', pin: [7189, 3238, 'mapa'] }
        ] }
      ]
    },
    {
      id: 's3', titulo: 'Acampamento e viagem rápida',
      itens: [
        { id: 'dutch', t: 'Melhorar a tenda do Dutch ($220)', d: 'No livro de contas. É pré-requisito da viagem rápida.', pin: [5010, 2440, 'loja', 1], g: [144], v: [['D', 285], ['C', 229]] },
        { id: 'mapaarthur', t: 'Comprar o mapa do Arthur ($325)', d: 'Libera a viagem rápida no acampamento e também nas fogueiras que você montar.', g: [144], v: [['D', 297], ['C', 247]] },
        { id: 'couro', t: 'Ferramentas de couro do Pearson ($225)', d: 'Sem elas, o Pearson não fabrica nenhuma bolsa.', g: [144] },
        { id: 'cidades', t: 'Visitar as cidades de trem ou diligência', d: 'A viagem rápida só vai para lugares que você já visitou.', g: [142], v: [['C', 264]] },
        { id: 'recados', t: 'Conquista perdível: atender 5 pedidos do acampamento', d: 'Precisa ser feita até o Capítulo 4. O companheiro tem que pedir primeiro; aqui estão alguns dos possíveis no Capítulo 2.', g: [145], v: [['C', 978]], need: 5, sub: [
          { id: 'rec-dutch', t: 'Dutch: cachimbo', d: "Cabana Vetter's Echo.", pin: [3409, 2092, 'item'] },
          { id: 'rec-lenny', t: 'Lenny: relógio de bolso', d: "Também em Vetter's Echo. Ele pede à noite." },
          { id: 'rec-mary', t: 'Mary-Beth: caneta-tinteiro', d: 'Gaveta na cabana de Osman Grove.', pin: [6586, 2223, 'item'] },
          { id: 'rec-pearson', t: 'Pearson: bússola naval', d: 'Casa de barcos da Mansão Braithwaite. Ele pede durante o pôquer.', pin: [5848, 3784, 'item'], v: [['B', 96]] },
          { id: 'rec-hosea', t: 'Hosea: livro', d: 'Casa no pântano, a noroeste de Saint Denis.', pin: [6720, 3080, 'item'] },
          { id: 'rec-bill', t: 'Bill: pomada de cabelo', d: 'À venda no armazém.' },
          { id: 'rec-susan', t: 'Susan: 2 oréganos' },
          { id: 'rec-coelho', t: 'Pearson: coelho', d: 'Ele pede de manhã.' }
        ] }
      ]
    },
    {
      id: 's4', titulo: 'Atributos e núcleos',
      itens: [
        { id: 'ginseng', t: 'Elixir de Ginseng (vida)', d: 'Ao pé de uma árvore na beira do penhasco, a oeste da Estação Flatneck.', pin: [4722, 2711, 'item'], g: [256], v: [['A', 71]] },
        { id: 'rum', t: 'Rum Envelhecido de Pirata (fôlego)', d: 'No topo do morro em Twin Stack Pass, dentro de um cofre.', pin: [5408, 2232, 'item'], g: [257], v: [['A', 79]] },
        { id: 'valeriana', t: 'Raiz de Valeriana (Olhos da Morte)', d: 'Janela do segundo andar do saloon queimado, em Limpany.', pin: [4902, 2534, 'item'], g: [257], v: [['A', 92]] },
        { id: 'trio', t: 'Os 3 tônicos juntos, no trem descarrilado', d: 'Rum e valeriana em um vagão difícil de alcançar; ginseng ao lado dos trilhos, no túnel. Aproveite a ida pelas barras de ouro.', pin: [5234, 1145, 'item'], g: [214, 250] },
        { id: 'cerca', t: 'Truque da cerca', opt: 1, d: 'Use o tônico e pule uma cerca no começo da animação: o efeito vale e o item não é gasto. Leva os atributos até o nível 8.', v: [['A', 105], ['E', 496]] },
        { id: 'carne', t: 'Estoque de carne temperada (núcleos dourados)', d: 'Carne de caça maior com tempero fortalece os núcleos por um dia de jogo.', g: [323], v: [['A', 195]], sub: [
          { id: 'hortela', t: 'Hortelã (vida)', pin: [4873, 2305, 'item', 1], v: [['A', 216]] },
          { id: 'oregano', t: 'Orégano (fôlego)', d: 'Em volta da Estação Flatneck.', pin: [4915, 2700, 'item', 1], v: [['A', 225]] },
          { id: 'tomilho', t: 'Tomilho (Olhos da Morte)', pin: [4872, 2657, 'item', 1], v: [['A', 233]] },
          { id: 'jacare', t: 'Carne de jacaré em Lagras', d: 'Encoste o cavalo na carcaça para pular a animação.', pin: [6854, 2973, 'caca', 1], g: [149], v: [['A', 258]] },
          { id: 'cozinhar', t: 'Cozinhar com os temperos na fogueira', v: [['A', 301]] }
        ] }
      ]
    },
    {
      id: 's5', titulo: 'Arsenal',
      desc: 'Leve óleo de armas: muitas delas são encontradas sujas.',
      itens: [
        { id: 'schofield', t: 'Revólver Schofield grátis', d: 'Médico de Valentine: olhe pela janela dos fundos, renda o médico e entre na sala secreta. Fuja rápido da lei.', pin: [4962, 1846, 'arma'], g: [181], v: [['E', 78], ['A', 543], ['D', 774]] },
        { id: 'lancaster', t: 'Carabina Lancaster grátis', d: 'Armeiro de Rhodes: fale com o rapaz pela janela do porão e depois renda o armeiro.', pin: [6163, 3434, 'arma'], g: [181], v: [['E', 137]] },
        { id: 'pump', t: 'Escopeta pump-action grátis', d: 'Rancho Chez Porter. Suba a escada do quarto principal até o sótão. A família atira assim que vê você. Na versão Deluxe, também sai de graça no armeiro.', pin: [4877, 1156, 'arma'], g: [180], v: [['E', 335], ['D', 816], ['A', 564]] },
        { id: 'semiauto', t: 'Escopeta semiautomática grátis', d: 'Porão da cabana da Mama Watson. Pegue também o Elixir de Ginseng sobre a lareira.', pin: [3822, 1956, 'arma'], g: [180, 255], v: [['E', 399], ['C', 609]] },
        { id: 'eremita', t: 'Escopeta rara do eremita', d: 'Salve antes! Ele mata com um tiro, e sem o save você pode perder a arma.', pin: [7433, 1119, 'arma'], g: [229, 253], v: [['E', 222]] },
        { id: 'acaodupla', t: 'Revólver de ação dupla grátis', d: "Lonnie's Shack: espere os homens dormirem e pegue a arma embaixo da cama.", pin: [6387, 2720, 'arma'], g: [180], v: [['E', 573]] },
        { id: 'catfish', t: 'Escopeta de cano duplo (Catfish Jacksons)', opt: 1, d: 'Em cima da lareira. Modelo comum, caso não queira enfrentar o eremita.', pin: [6159, 4146, 'arma'], g: [180], v: [['C', 589]] },
        { id: 'ferrolho', t: 'Rifle de ferrolho antes da hora', d: 'Na missão "Os primeiros serão os últimos", mate o guarda da esquerda na entrada do cânion antes que ele veja você. Só funciona na primeira vez.', g: [43], v: [['D', 850], ['E', 1092], ['A', 600]] },
        { id: 'antipragas', t: 'Carabina antipragas ($72)', d: 'Primeira compra no armeiro: preserva a pele de coelhos, guaxinins e texugos. Na versão Deluxe é grátis.', pin: [4969, 1863, 'loja'], g: [286], v: [['C', 837], ['F', 801]] },
        { id: 'springfield', t: 'Rifle Springfield ($120)', d: 'Para animais grandes. Também no armeiro.', g: [286, 148] },
        { id: 'pistoleiros', t: 'O mais nobre dos homens, e uma mulher', d: "Fale com Theodore Levin no Keane's Saloon, em Valentine. Pegue a arma de cada duelo na hora: depois ela some.", pin: [4995, 1873, 'arma'], g: [192], v: [['E', 645], ['C', 636]], sub: [
          { id: 'billy', t: 'Billy Midnight: pistola Mauser dourada', d: 'Pergunte por ele na bilheteria da estação de Rhodes.', pin: [6093, 3416, 'arma'], g: [193], v: [['E', 705]] },
          { id: 'granger', t: 'Emmet Granger: revólver único', d: 'Sítio a leste da Estação Flatneck.', pin: [5128, 2742, 'arma'], g: [192], v: [['C', 663]] },
          { id: 'flaco', t: 'Flaco Hernandez: revólver único', d: 'Cabana perto do lago Cairn, nas montanhas.', pin: [4465, 825, 'arma'], g: [193], v: [['C', 673]] },
          { id: 'belle', t: 'Black Belle (não dá arma)', d: 'Necessária para completar a missão.', pin: [7096, 2760, 'arma', 1], g: [193] }
        ] },
        { id: 'cobra', t: 'Salvar o homem picado por cobra', d: 'Evento aleatório. Dias depois ele aparece na cidade e paga um item no armeiro.', g: [225], v: [['C', 739]] },
        { id: 'flechas', t: 'Flechas especiais', g: [321], v: [['D', 1022]], sub: [
          { id: 'fl-padrao', t: 'Fabricar: caça pequena, melhorada e incendiária', d: 'Pelo guia, você já recebe essas três receitas no início do capítulo. A de caça pequena usa 1 flecha, 1 cartucho comum de escopeta e 1 pena de voo, que vem de patos, gansos e garças nas margens dos rios. Fabrique pela bolsa, em Ferramentas de criação.', g: [321], v: [['D', 1088], ['L', 47]] },
          { id: 'fl-veneno', t: 'Receita da flecha envenenada', d: 'Baú logo fora da Mysterious Hill Home, a nordeste da Estação Bacchus. O receptador também vende desde o Capítulo 2.', pin: [5727, 1085, 'receita'], g: [251, 321], v: [['D', 1148]] },
          { id: 'fl-dinamite', t: 'Receita da flecha de dinamite', d: 'Baú na base da pontezinha, ao sul da Reserva Wapiti. O receptador vende depois de "Um breve passeio em uma bela cidade".', pin: [5511, 839, 'receita'], g: [243, 321], v: [['D', 1072]] }
        ] },
        { id: 'calloway', t: 'Truque: revólver do Calloway', opt: 1, d: 'Só funciona logo após a primeira cena com o Levin no saloon. Veja o vídeo antes de começar a missão dos pistoleiros.', v: [['E', 847]] },
        { id: 'hosearifle', t: 'Truque: rifle Rolling Block do Hosea', opt: 1, d: 'Durante a missão do urso, com dinamite. Custa um pouco de honra.', v: [['E', 1187]] }
      ]
    },
    {
      id: 's6', titulo: 'Amuletos e sela',
      desc: 'Os amuletos funcionam sempre, sem precisar equipar.',
      itens: [
        { id: 'gato', r: ['am', 'ft'], t: 'Amuleto Olho de Gato', d: 'Em um cofre na ilha a oeste da Mansão Braithwaite; vá de barco. Tônicos fortificantes duram 20% mais.', pin: [5680, 3825, 'caca', 1], v: [['D', 1221], ['A', 354], ['B', 102]] },
        { id: 'tubarao', r: ['am', 'ft'], t: 'Amuleto Dente de Tubarão', d: 'Cofre nos destroços da praia, no extremo leste depois de Annesburg. Vínculo com o cavalo sobe 10% mais rápido.', pin: [7858, 1379, 'caca'], v: [['D', 1262], ['J', 89]] },
        { id: 'gaviao', t: 'Amuleto Garra de Gavião', d: 'Cofre em um acampamento destruído, junto à cachoeira congelada de Deadboot Creek, a oeste de Colter. Leve casaco. Puxar o arco gasta 30% menos fôlego.', pin: [3794, 714, 'caca'], v: [['J', 20]] },
        { id: 'corrida', t: 'Vencer 2 corridas de cavalo aleatórias', d: 'Contra o mesmo rival. A primeira vitória melhora o vínculo; a segunda dá +1 de velocidade a todos os seus cavalos.', g: [224], v: [['D', 687]] },
        { id: 'sela', seq: 1, t: 'Sela Trilha da Pantera', g: [156, 328], v: [['D', 590], ['G', 66], ['C', 927]], sub: [
          { id: 'sela1', t: 'Salvar e caçar uma pantera perfeita', d: 'Ao sul da Mansão Braithwaite. Um tiro de rifle na cabeça.', pin: [6258, 4021, 'caca', 1], v: [['D', 631]] },
          { id: 'sela2', t: 'Vender a pele e criar a sela no armadilheiro', v: [['D', 664]] }
        ] }
      ]
    },
    {
      id: 's7', titulo: 'Bolsa Lenda do Leste', peles: true,
      desc: 'Todas as peles precisam ser perfeitas (3 estrelas) e entregues ao Pearson. A bolsa final guarda 99 de cada item.',
      g: [144], v: [['D', 459], ['C', 874]],
      itens: [
        { id: 'b1', t: 'Bolsa de tônicos', sub: [
          { id: 'b1r', t: 'Suprimentos de remédios no nível 3' }, { id: 'b1a', pele: 'Veado' }, { id: 'b1b', pele: 'Cervo' }, { id: 'b1c', pele: 'Uapiti' } ] },
        { id: 'b2', t: 'Bolsa de ingredientes', sub: [
          { id: 'b2r', t: 'Doar 5 carcaças ao Pearson' }, { id: 'b2a', pele: 'Veado' }, { id: 'b2b', pele: 'Texugo' }, { id: 'b2c', pele: 'Esquilo' } ] },
        { id: 'b3', t: 'Bolsa de equipamentos', sub: [
          { id: 'b3r', t: 'Doar 3 objetos de valor na caixa' }, { id: 'b3a', pele: 'Veado' }, { id: 'b3b', pele: 'Uapiti' }, { id: 'b3c', pele: 'Pantera' } ] },
        { id: 'b4', t: 'Bolsa de provisões', sub: [
          { id: 'b4r', t: 'Provisões no nível 3' }, { id: 'b4a', pele: 'Veado' }, { id: 'b4b', pele: 'Bisão' }, { id: 'b4c', pele: 'Guaxinim' } ] },
        { id: 'b5', t: 'Bolsa de materiais', sub: [
          { id: 'b5r', t: 'Criar 3 receitas na fogueira' }, { id: 'b5a', pele: 'Veado' }, { id: 'b5b', pele: 'Javali' }, { id: 'b5c', pele: 'Iguana' } ] },
        { id: 'b6', t: 'Bolsa de objetos de valor', sub: [
          { id: 'b6r', t: 'Doar $50 na caixa' }, { id: 'b6a', pele: 'Veado' }, { id: 'b6b', pele: 'Castor' }, { id: 'b6c', pele: 'Coelho' } ] },
        { id: 'b7', t: 'Bolsa Lenda do Leste', d: 'Só depois das outras seis.', sub: [
          { id: 'b7a', pele: 'Veado' }, { id: 'b7b', pele: 'Suçuarana' }, { id: 'b7c', pele: 'Lobo' } ] }
      ]
    },
    {
      id: 's8', titulo: 'Cavalos', desc: 'Atributos finais, com tudo no máximo. O vínculo 4 dá +3 de vida e de fôlego. O melhor estribo (Hooded) ou uma sela do armadilheiro dá +2 de velocidade e de aceleração. As corridas aleatórias dão +1 de velocidade.',
      itens: [
        { id: 'arabe', atr: ['arabeBranco'], t: 'Árabe branco', d: 'A noroeste do Lago Isabella. Rápido, mas medroso: evite em caçadas a predadores.', pin: [3718, 1138, 'cavalo'], g: [134], v: [['G', 220], ['D', 1323], ['C', 331]] },
        { id: 'arabepreto', atr: ['arabePreto'], t: 'Árabe preto grátis', d: 'Evento aleatório à noite em Saint Denis: um bandido assalta um casal. O cavalo deles fica parado logo à frente. Melhor que o branco.', pin: [7045, 3358, 'cavalo'], g: [137], v: [['G', 260], ['C', 421]] },
        { id: 'arabeRajado', atr: ['arabeRajado'], t: 'Árabe rajado distorcido grátis', d: 'Na montanha a oeste da Reserva Wapiti. Tão veloz quanto o Árabe branco, mas com menos aceleração e vida. Chegue a pé, devagar, e use o laço.', pin: [5387, 714, 'cavalo', 1], v: [['K', 14]] },
        { id: 'perlino', atr: ['perlino'], t: 'Andaluz perlino grátis', d: 'Cavalo de guerra, muito corajoso. Fica solto na margem do rio, perto da cachoeira Brandywine Drop. Chegue a pé, devagar, e vá acalmando. Cuidado com as emboscadas dos Murfree na estrada.', pin: [7194, 1003, 'cavalo', 1], v: [['W']] },
        { id: 'foxtrotter', atr: ['mft'], t: 'Missouri Fox Trotter', opt: 1, need: 1, d: 'Rápido e corajoso. Há dois jeitos de pegar agora; basta um.', sub: [
          { id: 'mftmulher', t: 'Opção 1, mais fácil: a mulher do cavalo morto', d: 'Encontro aleatório depois do túnel, perto de Carmody Dell. Salve antes. Do segundo poste, atire nela de longe com um rifle de luneta: o evento recomeça e o cavalo pode voltar vivo. Se voltar morto, repita. Pelo guia, matar a mulher custa 20 de honra. Não dê carona a ela antes.', pin: [5795, 1896, 'cavalo'], g: [224], v: [['H', 16]] },
          { id: 'mft', t: 'Opção 2, difícil: missão do fotógrafo', d: 'Arcádia para amadores, parte 3, perto do Rancho Emerald. O autor do vídeo levou 6 tentativas.', pin: [6250, 2040, 'cavalo', 1], g: [186], v: [['G', 331], ['D', 1349], ['C', 388]] }
        ] },
        { id: 'estabulo', atr: ['turcomeno'], t: 'Truque: cavalo grátis do estábulo', opt: 1, d: 'Entre no estábulo com uma carroça pequena, atirando, e alimente o cavalo pelo menu até criar vínculo. Salve antes: a polícia vem atrás. O exemplo é o Turcomeno dourado de Saint Denis, que o guia só lista lá a partir do Capítulo 4.', pin: [7049, 3531, 'cavalo'], g: [137], v: [['G', 697]] }
      ]
    },
    {
      id: 's9', titulo: 'Passeio por Rhodes',
      desc: 'O restante do vídeo está no Capítulo 4. O fragmento de abalone foi para "Animais lendários", no Talismã Chifre de Bisão.',
      itens: [
        { id: 'joias', t: 'Dinheiro e joias no armário', d: 'Casa perto da cidade, segunda porta à direita. O local aparece no mapa do vídeo.', v: [['B', 41]] },
        { id: 'rumbarril', t: 'Rum Envelhecido de Pirata no barril', d: 'No píer atrás da cabana de pesca.', pin: [5791, 3869, 'item'], g: [274], v: [['B', 84]] }
      ]
    },
    {
      id: 'rc', titulo: 'Receitas para fabricar',
      desc: 'Cada panfleto ensina uma receita. No mapa ele sai de graça; o receptador também vende, a partir da missão indicada. As flechas envenenada e de dinamite estão em "Arsenal", em Flechas especiais. As outras receitas o Arthur já ganha no começo do Capítulo 2. Lista completa nas páginas 319 a 321 do guia.',
      itens: [
        { id: 'rc-machadinha', t: 'Machadinha teleguiada', d: 'No baú dentro da Flattened Cabin, ao sul de Moonstone Pond. O receptador vende desde o Capítulo 2.', pin: [6108, 1586, 'receita'], g: [251, 321] },
        { id: 'rc-amargo', t: 'Amargo especial', d: 'No baú entre os caixotes espalhados no chão, logo ao sul da represa de Owanjila. O receptador vende desde o Capítulo 2.', pin: [3491, 2912, 'receita'], g: [262, 319] },
        { id: 'rc-fogo', t: 'Garrafa incendiária volátil', d: 'No baú do acampamento abandonado na floresta queimada, a noroeste de Horseshoe Overlook. Receptador: depois de "A todo vapor".', pin: [4982, 2366, 'receita'], g: [257, 321] },
        { id: 'rc-estimulante', t: 'Estimulante equino especial', d: 'Em Limpany, no cofre debaixo da mesa da delegacia queimada, a sudoeste de Horseshoe Overlook. É o mesmo cofre da barra de ouro. Receptador: depois de "A todo vapor".', pin: [4920, 2562, 'receita'], g: [257, 319] },
        { id: 'rc-remedio', t: 'Remédio equino especial', d: 'No baú do canto sudeste do Forte Brennand, a sudoeste de Van Horn. Receptador: depois de "A todo vapor".', pin: [7017, 2240, 'receita'], g: [258, 321] },
        { id: 'rc-chumbo', t: 'Chumbo incendiário de escopeta', d: 'Debaixo de uma tábua do piso da cabana em ruínas de Copperhead Landing. Receptador: depois de "A todo vapor".', pin: [7329, 2636, 'receita'], g: [260, 321] },
        { id: 'rc-faca', t: 'Faca de arremesso envenenada', d: 'Debaixo de uma tábua do piso do barraco comprido, no nordeste de Saint Denis. Receptador: depois de "A todo vapor".', pin: [7263, 3204, 'receita'], g: [267, 321] },
        { id: 'rc-cura', t: 'Cura de vida especial', d: 'No baú do andaime da Face in the Cliff, ao norte de Moonstone Pond. Também é recompensa de "Nenhuma boa ação…". Receptador: depois de "Destilação americana".', pin: [6118, 1481, 'receita'], g: [251, 319] },
        { id: 'rc-dinamite', t: 'Dinamite volátil', d: 'Em Hani\'s Bethel, no baú debaixo da carroça quebrada, logo ao norte do laguinho. Receptador: depois de "Destilação americana".', pin: [6273, 1842, 'receita'], g: [251, 321] },
        { id: 'rc-oleo', t: 'Óleo de cobra especial', d: 'Debaixo de uma tábua do piso do barraquinho junto à ferrovia, no lado leste de Eris Field. Receptador: depois de "Destilação americana".', pin: [6267, 2806, 'receita'], g: [258, 319] },
        { id: 'rc-reanimador', t: 'Reanimador equino especial', d: 'Dentro de um toco de árvore a leste de Mattock Pond, no meio do caminho até o Rancho Hill Haven. Receptador: depois de "Destilação americana".', pin: [6171, 3128, 'receita'], g: [265, 319] },
        { id: 'rc-tonico', t: 'Tônico milagroso especial', d: 'No baú ao lado da barraca manchada de sangue, no platô rochoso a noroeste do Monte Shann, perto da crista. Receptador: depois de "Um breve passeio em uma bela cidade".', pin: [3488, 2163, 'receita'], g: [255, 319] },
        { id: 'rc-balote', t: 'Balote explosivo de escopeta', cap: 7, d: 'No baú logo fora da casa queimada do alquimista, junto à ferrovia entre Gaptooth Ridge e Cholla Springs. Fica em New Austin, onde o Arthur não pode ir. Antes do epílogo, compre no receptador depois de "Um breve passeio em uma bela cidade".', pin: [1379, 4328, 'receita'], g: [269, 321] }
      ]
    },
    {
      id: 'sl', titulo: 'Animais lendários',
      desc: 'Cada um rende uma peça que o receptador transforma em amuleto ou talismã. Os talismãs que pedem outros materiais ficam no fim da lista, com os materiais.', g: [162, 313], v: [],
      itens: [
        { id: 'cervo', t: 'Cervo', d: 'Amuleto: peles de melhor qualidade. Faça antes da bolsa. A caça é liberada pela missão "Procurado por um ego ferido".', pin: [3246, 2366, 'caca'], g: [162, 254, 313], v: [['D', 425], ['A', 436], ['C', 807]] },
        { id: 'carneiro', t: 'Carneiro', d: 'Perto de Cattail Pond. Amuleto: dobra a colheita de orégano, tomilho e hortelã.', pin: [4470, 1813, 'caca'], g: [249, 313], v: [['A', 328]] },
        { id: 'lg-lobo', t: 'Lobo', d: 'Resistência a álcool em dobro.', pin: [5345, 1012, 'caca'] },
        { id: 'lg-uapiti', t: 'Uapiti', d: 'Mais 10% de dinheiro ao saquear.', pin: [5686, 1206, 'caca'] },
        { id: 'lg-urso', t: 'Urso', d: 'Depois da missão "Procurado por um ego ferido". A garra vira o Talismã Garra de Urso, no fim desta lista.', pin: [6293, 1183, 'caca'] },
        { id: 'lg-bisao', t: 'Bisão branco', d: 'O chifre vira o Talismã Chifre de Bisão, no fim desta lista.', pin: [3847, 1132, 'caca'] },
        { id: 'lg-raposa', t: 'Raposa', d: 'Olhos de Águia duram 5 segundos a mais.', pin: [6171, 3231, 'caca'] },
        { id: 'lg-coiote', t: 'Coiote', d: 'Mais experiência de Olhos da Morte.', pin: [5773, 2846, 'caca'] },
        { id: 'lg-castor', t: 'Castor', d: 'Armas se desgastam mais devagar.', pin: [6995, 1998, 'caca'] },
        { id: 'lg-javali', t: 'Javali', d: 'A presa vira o Talismã Presa de Javali, no fim desta lista.', pin: [6948, 2664, 'caca'], v: [['M', 5]] },
        { id: 'lg-alce', t: 'Alce', d: 'Mais experiência de vida.', pin: [7286, 793, 'caca'] },
        { id: 'lg-pantera', t: 'Pantera Giaguaro', d: 'Só depois do desafio Mestre Caçador 9.', pin: [6460, 3915, 'caca'] },
        { id: 'lg-jacare', t: 'Jacaré', d: 'Aparece em uma missão da história. O dente vira o Talismã Dente de Jacaré, no fim desta lista.', cap: 4, pin: [6755, 2988, 'caca'] },
        { id: 'lg-tatanka', t: 'Bisão Tatanka', d: 'Menos dano em luta corpo a corpo.', cap: 7, pin: [3791, 4446, 'caca'] },
        { id: 'lg-antilocapra', t: 'Antilocapra', d: 'Carcaças no cavalo deixam de apodrecer.', cap: 7, pin: [2312, 5124, 'caca'], v: [['F', 1401]] },
        { id: 'lg-sucuarana', t: 'Suçuarana', d: 'Mais experiência de fôlego.', cap: 7, pin: [751, 4688, 'caca'] },
        { id: 'tal-urso', t: 'Talismã Garra de Urso', d: 'O núcleo de vida cai 10% mais devagar. Junte a garra do Urso lendário e os dois materiais abaixo, em qualquer ordem.', g: [313], sub: [
          { id: 'tal-urso-quartzo', t: 'Pedaço de quartzo', d: 'Chega pelo correio depois de enviar o local do primeiro osso de dinossauro (Rumo aos 100%).', g: [208] },
          { id: 'tal-urso-pulseira', t: 'Pulseira de corrente de prata', d: 'Não tem lugar fixo: aparece ao saquear corpos, gavetas e casas.' },
          { id: 'tal-urso-criar', t: 'Criar o talismã no receptador', d: 'Com a peça do animal e os dois materiais, escolha "Criar" em qualquer receptador.' }
        ] },
        { id: 'tal-bisao', t: 'Talismã Chifre de Bisão', d: 'O núcleo de fôlego cai 10% mais devagar. Junte o chifre do Bisão branco e os dois materiais abaixo, em qualquer ordem.', g: [313], sub: [
          { id: 'abalone', t: 'Fragmento de abalone em Rhodes', d: 'Na casa velha dentro da cidade, um pouco ao norte da delegacia.', pin: [6189, 3379, 'caca'], g: [265, 313], v: [['B', 9]] },
          { id: 'tal-bisao-brinco', t: 'Brinco de prata', d: 'Não tem lugar fixo: aparece ao saquear corpos, gavetas e casas.' },
          { id: 'tal-bisao-criar', t: 'Criar o talismã no receptador', d: 'Com o chifre e os dois materiais, escolha "Criar" em qualquer receptador.' }
        ] },
        { id: 'tal-javali', t: 'Talismã Presa de Javali', d: 'Os núcleos de vida e de fôlego do cavalo caem 10% mais devagar. Junte a presa do Javali lendário e os dois materiais abaixo, em qualquer ordem.', g: [313], v: [['M', 0]], sub: [
          { id: 'tal-javali-brinco', t: 'Brinco de ouro em Lakay', d: 'Na mesa da casa do sul da vila. Nem sempre está lá; brincos de ouro também aparecem ao saquear.', pin: [6862, 3035, 'caca'], v: [['M', 15]] },
          { id: 'tal-javali-cobalto', t: 'Madeira petrificada de cobalto', d: 'No baú da carroça sob a rocha, a noroeste do Lago Isabella. Tem dinheiro junto.', pin: [3719, 1048, 'caca'], g: [248, 313], v: [['M', 30]] },
          { id: 'tal-javali-criar', t: 'Criar o talismã no receptador', d: 'Com a presa e os dois materiais, escolha "Criar" em qualquer receptador.', v: [['M', 38]] }
        ] },
        { id: 'tal-jacare', t: 'Talismã Dente de Jacaré', cap: 4, d: 'O núcleo de Olhos da Morte cai 10% mais devagar. Junte o dente do Jacaré lendário e os dois materiais abaixo, em qualquer ordem.', g: [313], sub: [
          { id: 'tal-jacare-algemas', t: 'Algemas antigas da Guerra Civil', d: 'Chegam pelo correio ao completar o conjunto de cartas de cigarro "Smoking and Other Hobbies" (Rumo aos 100%).', g: [199] },
          { id: 'tal-jacare-pulseira', t: 'Pulseira de ouro articulada', d: 'Não tem lugar fixo: aparece ao saquear corpos, gavetas e casas.' },
          { id: 'tal-jacare-criar', t: 'Criar o talismã no receptador', d: 'Com a peça do animal e os dois materiais, escolha "Criar" em qualquer receptador.' }
        ] },
      ]
    },
    {
      id: 'sx', titulo: 'Missões secundárias do Capítulo 2',
      desc: 'Os nomes são os do jogo em português.',
      itens: [
        { id: 'x-mary', t: 'Amamos de verdade uma vez', perde: 1, g: [48] },
        { id: 'x-oleo', t: 'O bom e honesto óleo de cobra', perde: 1, d: 'Última chance antes de "É uma terra de Murfrees", no Capítulo 5.', g: [48, 87] },
        { id: 'x-arcadia', t: 'Arcádia para amadores', d: 'O fotógrafo Albert Mason, em 5 partes.', g: [186] },
        { id: 'x-circo', t: 'O cheiro de tinta a óleo', d: 'Começa no saloon de Van Horn.', g: [186] },
        { id: 'x-doacao', t: 'Arrecadação de fundos', d: 'Em Saint Denis, até o fim do Capítulo 6.', g: [186] },
        { id: 'x-sonhos', t: 'Sonhos americanos', d: 'Antes, encontre as três cenas de crime.', g: [191] },
        { id: 'x-noite', t: 'A Fine Night for It', g: [191] }
      ]
    },
    {
      id: 'c3', titulo: 'Capítulo 3', cap: 3,
      itens: [
        { id: 'c3h', t: 'Terminar a história do capítulo', g: [54], sp: 1 },
        { id: 'c3agio', t: 'Agiotagem e outros pecados IV', perde: 1, d: 'Fica indisponível depois de "Um breve passeio em uma bela cidade".', g: [194] },
        { id: 'c3amor', t: 'A rota do verdadeiro amor I a III', g: [59] },
        { id: 'c3circo', t: "Só podia ser britânico", d: 'Rende material para um amuleto de fôlego.', g: [187] },
        { id: 'c3bem', t: 'Nenhuma boa ação…', g: [187] },
        { id: 'c3hist', t: 'As iniquidades da história', g: [187] },
        { id: 'c3peixe', t: 'Peixes lendários', d: 'A busca começa neste capítulo.', g: [164] },
        { id: 'c3turco', atr: ['turcomeno'], t: 'Turcomeno baio escuro grátis', perde: 1, d: 'Só durante a missão "Bife a cavalo". No fim dela, já no receptador, alimente o cavalo pelo menu até criar vínculo. Depois volte lá para buscar.', pin: [5712, 3067, 'cavalo'], g: [62], v: [['G', 573]] },
        { id: 'c3cavalo', t: 'Receptador de cavalos', d: 'Liberado em "Bife a cavalo".', g: [62] }
      ]
    },
    {
      id: 'c4', titulo: 'Capítulo 4', cap: 4,
      itens: [
        { id: 'c4h', t: 'Terminar a história do capítulo', d: 'Antes da última missão, "Investimentos, a velha arte americana", resolva as pendências.', g: [72], sp: 1 },
        { id: 'c4irma', t: 'Ajudando um irmão e Irmãos e irmãs, sem exceção', perde: 1, d: 'Última chance neste capítulo. Libera outra missão no Capítulo 6.', g: [76] },
        { id: 'c4pai', t: 'Paternidade e outros sonhos', perde: 1, d: 'Última chance neste capítulo.', g: [77] },
        { id: 'c4mansao', t: 'Voltar à Mansão Braithwaite: barra de ouro e broche', pin: [5931, 3764, 'ouro'], g: [265], v: [['B', 48]] },
        { id: 'c4calloway', t: 'O mais nobre dos homens e uma mulher III e IV: revólver do Calloway', d: 'Depois dos quatro pistoleiros.', g: [193], v: [['E', 757]] },
        { id: 'c4arabe', atr: ['arabePreto', 'turcomeno'], t: 'Árabe preto e Turcomeno à venda', d: 'Estábulo de Saint Denis.', pin: [7049, 3531, 'cavalo'], g: [137] },
        { id: 'c4mft', atr: ['mft'], t: 'Missouri Fox Trotter à venda', d: 'Estábulo de Scarlett Meadows.', pin: [6078, 2592, 'cavalo'], g: [137] },
        { id: 'c4arte', t: "Arte e manha", g: [188] },
        { id: 'c4boy', t: 'Um garoto elétrico', d: 'Rende a lanterna elétrica.', g: [188] },
        { id: 'c4saber', t: 'As benevolências do conhecimento', g: [188] },
        { id: 'c4lacos', t: 'Os laços que nos unem', g: [187] },
        { id: 'c4ideal', t: 'Idealismo e pragmatismo para iniciantes', g: [189] },
        { id: 'c4irmaos', t: 'Oh, irmão', g: [186] },
        { id: 'c4exot', t: 'Duquesas e outros animais', d: 'Coleta de plumas e orquídeas.', g: [206] }
      ]
    },
    {
      id: 'c5', titulo: 'Capítulo 5', cap: 5,
      itens: [
        { id: 'c5h', t: 'Terminar a história do capítulo', g: [86], sp: 1 },
        { id: 'c5rec', t: 'Caçadas a recompensa', perde: 1, d: 'Ficam bloqueadas depois de "É uma terra de Murfrees".', g: [184] },
        { id: 'c5anc', t: 'A sabedoria dos anciãos', g: [189] }
      ]
    },
    {
      id: 'c6', titulo: 'Capítulo 6', cap: 6, desc: 'É o capítulo com mais missões perdíveis. Faça as secundárias assim que aparecerem.',
      itens: [
        { id: 'c6h', t: 'Terminar a história do capítulo', g: [94], sp: 1 },
        { id: 'c6abs', t: 'Não busque absolvição I e II', perde: 1, d: 'Exige honra alta.', g: [99] },
        { id: 'c6anjo', t: 'Sobre homens e anjos', perde: 1, d: 'Exige "Irmãos e irmãs, sem exceção", do Capítulo 4.', g: [100] },
        { id: 'c6amor', t: 'A rota do verdadeiro amor IV e V', perde: 1, g: [100] },
        { id: 'c6agio', t: 'Agiotagem e outros pecados VI e VII', perde: 1, g: [101] },
        { id: 'c6vet', t: 'O veterano', d: "No lago O'Creagh's Run.", g: [190] },
        { id: 'c6buell', atr: ['buell'], t: 'Truque: cavalo Buell', opt: 1, d: 'Depois da primeira missão de "O veterano", dá para pegar o cavalo dele. Atenção: o vídeo conta o fim dessa missão e fala do epílogo.', pin: [6448, 1319, 'cavalo'], g: [190], v: [['G', 908]] },
        { id: 'c6will', t: "Willard's Rest", g: [181] }
      ]
    },
    {
      id: 'c7', titulo: 'Epílogo', cap: 7,
      itens: [
        { id: 'c7a', t: 'Terminar a parte 1', g: [114], sp: 1 },
        { id: 'c7b', t: 'Terminar a parte 2', g: [122], sp: 1 },
        { id: 'c7inf', t: 'O inferno americano, queimado', g: [191], sp: 1 },
        { id: 'c7mundo', t: 'Um mundo melhor, um novo amigo', g: [212], sp: 1 }
      ]
    },
    {
      id: 'sc', titulo: 'Rumo aos 100%',
      desc: 'Metas longas que vale começar cedo.',
      itens: [
        { id: 'cem-desafios', t: 'Completar todos os desafios', g: [172] },
        { id: 'cem-cartas', t: 'Um conjunto de cartas de cigarro', g: [199] },
        { id: 'cem-ossos', t: 'Ossos de dinossauro', g: [208] },
        { id: 'cem-rochas', t: 'Gravuras nas rochas', g: [210] },
        { id: 'cem-sonhos', t: '20 apanhadores de sonhos', g: [212] },
        { id: 'cem-esconderijos', t: 'Limpar os esconderijos de gangues', g: [218] },
        { id: 'cem-mesa', t: 'Jogar cada jogo de mesa uma vez', g: [220] },
        { id: 'cem-vinculo', t: 'Vínculo nível 4 com um cavalo', g: [140] },
        { id: 'cem-roubos', t: 'Roubar casa, loja, diligência e trem', g: [178] },
        { id: 'cem-lista', t: 'Conferir a lista completa de requisitos', cap: 7, g: [334], sp: 1 }
      ]
    },
    {
      id: 'tr', titulo: 'Trapaças', extra: 1,
      desc: 'Estas trapaças precisam ser achadas antes: compre o jornal, abra a bolsa em Documentos e leia. Para digitar, abra o menu de pausa, vá em Configurações e depois em Trapaças. Cuidado: ligar uma trapaça bloqueia o salvamento e as conquistas. Salve antes e carregue esse save para voltar ao normal. As outras trapaças, cerca de 20, funcionam desde o começo. Não contam no progresso geral.',
      itens: [
        { id: 'tr-jornais', opt: 1, t: 'Onde comprar os jornais', d: 'Cada jornal é vendido em duas cidades. O guia não mostra onde fica o jornaleiro, por isso os pinos marcam só a cidade.', g: [320], sub: [
          { id: 'tr-valentine', t: 'Valentine: New Hanover Gazette', pin: [4935, 1880, 'trapaca', 1] },
          { id: 'tr-annesburg', t: 'Annesburg: New Hanover Gazette', pin: [7360, 1430, 'trapaca', 1] },
          { id: 'tr-strawberry', t: 'Strawberry: Blackwater Ledger', pin: [3834, 2752, 'trapaca', 1] },
          { id: 'tr-blackwater', t: 'Blackwater: Blackwater Ledger', cap: 7, d: 'O Arthur é procurado lá. Use Strawberry até o epílogo.', pin: [4570, 3420, 'trapaca', 1] },
          { id: 'tr-saintdenis', t: 'Saint Denis: Saint Denis Times', pin: [7120, 3335, 'trapaca', 1] },
          { id: 'tr-rhodes', t: 'Rhodes: Saint Denis Times', pin: [6168, 3415, 'trapaca', 1] }
        ] },
        { id: 'tr-honra0', r: ['pp'], t: '"Balance. All is balance"', d: 'Deixa a honra no meio. New Hanover Gazette nº 27, à venda desde o começo do Capítulo 2.', g: [320] },
        { id: 'tr-simples', r: ['pp'], t: '"A simple life, a beautiful death"', d: 'Dá as armas simples. No mesmo jornal: New Hanover Gazette nº 27.', g: [320] },
        { id: 'tr-silencio', r: ['pp'], t: '"Death is silence"', d: 'Dá as armas silenciosas, como arco e facas. New Hanover Gazette nº 27.', g: [320] },
        { id: 'tr-municao', r: ['pp'], t: '"Abundance is the dullest desire"', d: 'Munição infinita. New Hanover Gazette nº 27.', g: [320] },
        { id: 'tr-pesadas', r: ['pp'], cap: 3, t: '"Greed is American virtue"', d: 'Dá as armas pesadas. Blackwater Ledger nº 65 ou Saint Denis Times nº 46, depois de "Mágicos nas horas vagas".', g: [320] },
        { id: 'tr-mapa', r: ['pp', 'pg'], cap: 4, t: '"You long for sight but see nothing"', d: 'Revela o mapa inteiro. Blackwater Ledger nº 66, New Hanover Gazette nº 31 ou Saint Denis Times nº 47, depois de "Os prazeres da civilização".', g: [320] },
        { id: 'tr-honra', r: ['pp', 'pg'], cap: 4, t: '"Virtue unearned is not virtue"', d: 'Honra no máximo. Blackwater Ledger nº 67 ou Saint Denis Times nº 48, depois de "Prazeres urbanos".', g: [320] },
        { id: 'tr-fortalece', r: ['pp', 'pg'], cap: 5, t: '"You seek more than the world offers"', d: 'Reforça vida, fôlego e Dead Eye. Blackwater Ledger nº 68, depois de "Querido tio Tacitus". Outro site diz Saint Denis Times nº 52, no Capítulo 6.', g: [320] },
        { id: 'tr-folego', r: ['pp', 'pg'], cap: 5, t: '"The lucky be strong evermore"', d: 'Fôlego infinito para você e o cavalo. Blackwater Ledger nº 68 ou Saint Denis Times nº 49, depois de "Querido tio Tacitus".', g: [320] },
        { id: 'tr-guerra', r: ['pp', 'pg'], cap: 7, t: '"You are a beast built for war"', d: 'Dá um cavalo de guerra. Blackwater Ledger nº 72 ou Saint Denis Times nº 53, depois de "A vida não para".', g: [320] },
        { id: 'tr-circo', r: ['pp', 'pg'], cap: 7, t: '"Would you be happier as a clown?"', d: 'Dá a carroça de circo. Blackwater Ledger nº 73 ou Saint Denis Times nº 54, depois de "A classe proprietária".', g: [320] },
        { id: 'tr-receitas', r: ['pp'], opt: 1, t: '"Eat of knowledge"', d: 'Ensina todas as receitas de uma vez. Funciona desde o começo, sem jornal, mas também bloqueia o salvamento.' }
      ]
    },
    {
      id: 'cu', titulo: 'Curiosidades e extras', extra: 1,
      desc: 'Achados que não fazem parte da história nem liberam nada necessário. Não contam no progresso geral.',
      itens: [
        { id: 'cu-shady', t: 'Achados em volta de Shady Belle', d: 'Pode fazer em qualquer ordem. Cuidado com os jacarés.', v: [['S']], sub: [
          { id: 'cu-corpo', t: 'Corpo perto da estrada', d: 'Na curva ao sul da ferrovia.', pin: [6687, 3719, 'curio'] },
          { id: 'cu-espada', t: 'Espada de pirata quebrada', d: 'No barco destruído da ilhota. Vá de barco.', pin: [6778, 3671, 'curio'] },
          { id: 'cu-presos', t: 'Dois presos mortos e uma carta', d: 'A carta de cigarro do presidente Macalister está na janela da cabana.', pin: [6759, 3819, 'curio'] },
          { id: 'cu-bau', t: 'Baú na ilhota', d: 'Ao lado da árvore, no acampamento.', pin: [6757, 3911, 'curio'] },
          { id: 'cu-cofre1', t: 'Cofre na casinha da margem', d: 'Tem dinheiro dentro.', pin: [6664, 3872, 'curio'] },
          { id: 'cu-cofre2', t: 'Cofre junto à casa de madeira', d: 'No chão, encostado na parede.', pin: [6622, 3860, 'curio'] },
          { id: 'cu-dinamite', t: 'Carta de cigarro: Dinamite', d: 'Na varanda dos fundos da mansão.', pin: [6595, 3838, 'curio'] },
          { id: 'cu-valeriana', t: 'Raiz de Valeriana', d: 'Nas caixas do pátio da mansão. No vídeo, há bandidos por perto.', pin: [6580, 3850, 'curio', 1] }
        ] },
        { id: 'cu-montanha', t: 'Montanha com itens escondidos', d: 'A subida começa entre a estrada e a ferrovia, no leste das Grizzlies. Salve antes, porque dá para despencar.', pin: [6035, 1100, 'curio'], v: [['T']], seq: 1, sub: [
          { id: 'cu-mont1', t: 'Acampamento abandonado', d: 'O cofre tem $51,38 e um Rum Envelhecido de Pirata.' },
          { id: 'cu-mont2', t: 'Ninho no penhasco', d: 'Tem uma amolita e uma fluorita. Ao lado, o Arthur pode sentar e ver a paisagem.' }
        ] }
      ]
    }
  ],

  /* página do guia com o mapa de habitat de cada animal */
  peles: {
    'Veado': ['Deer', 153], 'Cervo': ['Buck', 151], 'Uapiti': ['Elk', 154], 'Texugo': ['Badger', 149],
    'Esquilo': ['Squirrel', 160], 'Pantera': ['Panther', 156], 'Bisão': ['Bison', 150], 'Guaxinim': ['Raccoon', 158],
    'Javali': ['Boar', 150], 'Iguana': ['Iguana', 155], 'Castor': ['Beaver', 150], 'Coelho': ['Rabbit', 158],
    'Suçuarana': ['Cougar', 152], 'Lobo': ['Wolf', 161]
  },

  caca: {
    armas: [
      ['Pequeno', 'Esquilo, rato, pássaros pequenos', 'Flecha de caça pequena'],
      ['Moderado', 'Coelho, guaxinim, texugo, iguana', 'Carabina antipragas'],
      ['Médio', 'Coiote, raposa, castor', 'Arco comum ou carabina de repetição'],
      ['Grande', 'Veado, cervo, javali, lobo, pantera, suçuarana', 'Rifle ou flecha envenenada'],
      ['Enorme', 'Uapiti, bisão, urso, alce', 'Rifle de precisão ou flecha melhorada']
    ],
    dicas: [
      ['Assoviar mirando faz o animal parar e esticar o pescoço', 544],
      ['Laçar e finalizar com a faca preserva a pele', 665],
      ['Aproximar-se contra o vento', 392],
      ['Iscas potentes atraem animais 3 estrelas', 1051],
      ['Loção de disfarce esconde o seu cheiro', 1181],
      ['Levar um segundo cavalo dobra a carga', 1286]
    ]
  }
};
