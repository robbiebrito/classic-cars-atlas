const monzaSources = {
  teste82: ['Quatro Rodas, comparativo do 1.6 e chegada do 1.8', 'https://quatrorodas.abril.com.br/carros-classicos/classicos-monza-hatch-iniciou-a-melhor-fase-da-chevrolet-no-brasil/'],
  historia: ['Motor1, retrospectiva do Monza sedã', 'https://motor1.uol.com.br/features/587301/chevrolet-monza-40anos-historia-sedan/'],
  cronologia: ['Autoentusiastas, evolução da linha ano a ano', 'https://autoentusiastas.com.br/2022/04/chevrolet-monza-40-anos-relembre-esse-sucesso/'],
  series: ['AutoLivraria, retrospectiva das séries especiais', 'https://autolivraria.com.br/bc/informe-se/passado/chevrolet/historia-chevrolet-monza-sl-sle-sr-classic-500ef-gl-gls-ascona-cavalier/4/amp/'],
  transicao: ['Autoentusiastas, reestilização, injeção e mudanças de acabamento', 'https://www.autoentusiastasclassic.com.br/2012/10/trinta-anos-chevrolet-monza.html?m=0'],
  manual87: ['GM do Brasil, manual do Monza de 1987, motores', 'https://monzaclubeoficial.com.br/wp-content/uploads/2024/11/monza-1987.pdf#page=100'],
  cambio87: ['GM do Brasil, manual do Monza de 1987, transmissões', 'https://monzaclubeoficial.com.br/wp-content/uploads/2024/11/monza-1987.pdf#page=101'],
  gm500: ['Chevrolet, ficha oficial do Monza 500 EF de 1990', 'https://news.chevrolet.com.br/newsroom.detail.html/Pages/news/br/pt/2026/nov/1127-monza-500.html'],
  catalogo: ['Guia Carros, catálogo de versões por ano-modelo', 'https://guiacarros.com.br/catalogo/chevrolet/monza'],
};

const monzaPeriods = {
  1983: 'O ano de 1983 marcou a chegada do sedã, com duas ou quatro portas, depois da estreia do hatch em 1982. A nova carroceria ampliava a oferta da Chevrolet no segmento médio. O motor 1.6 desta ficha pertence à fase inicial da linha, que já começava a oferecer o 1.8 em outras configurações.',
  1984: 'Em 1984, a linha atingiu 100 mil unidades produzidas e começou a sequência de três anos na liderança de vendas. O comprador já encontrava configurações 1.6 e 1.8, em um catálogo que combinava a carroceria hatch com os sedãs de duas e quatro portas.',
  1985: 'Em 1985, a Chevrolet revisou a apresentação da linha, com mudanças no painel e nos acabamentos. O Monza já era líder de vendas e a gama acomodava propostas distintas, dos carros de entrada às configurações com transmissão automática.',
  1986: 'Em 1986, o Monza completou seu terceiro ano consecutivo como o carro mais vendido do Brasil. A Chevrolet ampliou a faixa de acabamento com o Classic, enquanto as configurações anteriores seguiam atendendo a outras faixas de preço.',
  1987: 'Na linha 1987, o 2.0 se tornou uma alternativa ao 1.8. Era uma resposta para quem queria mais força nas retomadas, particularmente no Classic, em que desempenho e conforto precisavam andar juntos.',
  1988: 'Em 1988 o Monza já vinha de três anos de liderança nacional e agora enfrentava um mercado em que o Gol havia tomado o primeiro lugar. A GM atualizou o desenho e manteve espaço para um sedã mais luxuoso no Classic SE, acima do SL/E.',
  1989: 'Em 1989, o sedã ainda conservava o desenho da primeira fase. O 1.8 e o 2.0 conviviam na gama, e a Chevrolet ainda não havia colocado a edição 500 EF com injeção multiponto no catálogo regular de 1990.',
  1990: 'Em 1990, a edição 500 EF estreou a injeção multiponto na Chevrolet nacional. A novidade saiu numa série própria. A configuração SL/E desta ficha pertence à linha regular daquele ano.',
  1991: 'A reestilização de 1991 redesenhou frente e traseira e deu origem ao apelido Tubarão. Foi também um ano de transição entre carburador e injeção eletrônica. O mês de fabricação e a configuração ajudam a identificar qual sistema equipa um carro de 1991.',
  1992: 'Em 1992, a linha já tinha a carroceria Tubarão e a injeção eletrônica fazia parte da oferta regular. A gama ia do SL às versões de topo e incluía a série Barcelona, criada em torno dos Jogos Olímpicos daquele ano.',
  1993: 'Esta ficha fica no fim da fase SL/E. Na linha seguinte, a Chevrolet adotou as siglas GL e GLS para o Monza, alinhando o sedã à nomenclatura que já usava em outros carros da marca.',
  1994: 'A linha 1994 marca a passagem de SL e SL/E para GL e GLS. A Chevrolet também usou o GL como base das séries Club e Hi-Tech, diferenciadas sobretudo por equipamentos e acabamento.',
  1995: 'Em 1995, GL e GLS formavam a linha regular. A carroceria Tubarão vinha da reestilização de 1991 e a injeção já fazia parte do Monza. O ano seguinte encerraria a produção do sedã.',
};

const monzaFamilies = {
  '': {
    role: 'A denominação desta ficha identifica a cilindrada. Na primeira metade dos anos 1980, a GM montou sua oferta em torno do hatch e do sedã e ampliou as combinações de motor e acabamento à medida que o Monza ganhou mercado.',
    finish: 'A ficha do acervo não registra uma sigla de acabamento para esta configuração. Carroceria, revestimentos e opcionais devem ser identificados pelo catálogo de época ou pela documentação do exemplar.',
  },
  L: {
    role: 'O L aparece nas listas de versões de 1987 como uma configuração de entrada. No catálogo, convivia com o SL/E e o Classic, que atendiam a compradores em busca de mais acabamento.',
    finish: 'Vale conferir o emblema, a carroceria e a documentação do exemplar. A presença de algum opcional isolado não identifica o acabamento de fábrica.',
  },
  SL: {
    role: 'O SL ocupava a parte de entrada da gama, abaixo do SL/E. Foi também a base da série Barcelona. Na reorganização da linha para 1994, o GL passou a ocupar o lugar do SL.',
    finish: 'O SL compartilhava a arquitetura do restante da linha. Para identificar o conjunto original, o ano e o número de portas são tão relevantes quanto a sigla.',
  },
  'SL/E': {
    role: 'O SL/E surgiu na primeira fase do Monza como uma opção de acabamento mais elaborada. Com a chegada do Classic, ficou entre as configurações de entrada e o topo da linha. O GLS assumiu essa posição na reorganização de 1994.',
    finish: 'O SL/E atravessou tanto a carroceria original quanto a fase Tubarão. A sigla persistiu enquanto acabamento, motores e equipamentos mudavam, por isso as peças de identificação precisam ser lidas junto com o ano-modelo.',
  },
  Classic: {
    role: 'O Classic surgiu em 1986 como uma série derivada do SL/E voltada a quem queria um Monza mais equipado. A Chevrolet deu continuidade à proposta como acabamento de topo. O Classic SE foi o desdobramento dessa configuração.',
    finish: 'O acabamento e a apresentação distinguiam o Classic do SL/E. O câmbio automático ampliava a oferta de conforto nas configurações que o recebiam.',
  },
  'Classic SE': {
    role: 'O Classic SE deu continuidade à proposta do Classic de 1986. Como versão superior, serviu de base a configurações mais equipadas e conviveu, no começo dos anos 1990, com mudanças importantes na alimentação do motor.',
    finish: 'O período do Classic SE inclui as carrocerias anterior e posterior à reforma de 1991. A versão também teve configurações distintas de alimentação. O 500 EF e seus números de fábrica documentam uma série específica.',
  },
  Barcelona: {
    role: 'A Chevrolet criou o Barcelona em 1992 como série limitada alusiva aos Jogos Olímpicos. Partiu do SL e ofereceu a série em 1.8 e 2.0. A identificação da edição estava no conjunto visual, comum à proposta dos dois motores.',
    finish: 'A série era prata, com rodas de alumínio, grade e retrovisores na cor da carroceria e identificação lateral. A retrospectiva registra carrocerias de duas e quatro portas.',
  },
  GL: {
    role: 'O GL sucedeu o SL na linha 1994. A GM alinhava a nomenclatura de seus carros, e o GL representava a configuração regular de entrada, abaixo do GLS.',
    finish: 'Compartilhava a carroceria da fase Tubarão com o GLS. A sigla indica o nível de acabamento, e a cilindrada é indicada separadamente na ficha.',
  },
  GLS: {
    role: 'O GLS assumiu o lugar do SL/E em 1994. Com o fim do Classic na cronologia mais difundida, tornou-se o acabamento superior da linha regular e seguiu até a despedida do modelo.',
    finish: 'O GLS se diferenciava pelo acabamento e pela oferta de equipamentos de conforto. Câmbio, combustível e opcionais dependem da configuração e da documentação de cada ano.',
  },
  Club: {
    role: 'O Club foi uma série especial de 1994. A Chevrolet partiu do GL e acrescentou itens associados ao GLS para oferecer uma configuração intermediária com identidade própria.',
    finish: 'A retrospectiva registra unidades em azul ou vinho, rodas de alumínio e freios traseiros a disco entre os destaques da série.',
  },
  'Hi-Tech': {
    role: 'O Hi-Tech foi uma série de 1994 baseada no GL. A Chevrolet usou a edição para reunir recursos tecnológicos em um Monza fora da linha regular, retomando equipamentos que haviam aparecido no Classic SE.',
    finish: 'Painel digital, computador de bordo e freios ABS caracterizavam a série. São elementos de identificação mais específicos que a cor ou uma roda isolada.',
  },
};

const monzaEngines = {
  '1.6': 'O 1.6 de quatro cilindros montado transversalmente foi a motorização de estreia. Na fase inicial, a mistura de ar e combustível era dosada por carburador. A linha teve motores preparados separadamente para gasolina ou álcool.',
  '1.8': 'O 1.8 surgiu na linha 1983. Mantinha os quatro cilindros em linha e a montagem transversal, com cilindrada de 1.796 cm³. Era a primeira resposta ao desempenho modesto do 1.6 diante do Passat e do Corcel.',
  '2.0': 'O 2.0 de quatro cilindros em linha tinha 1.998 cm³, com diâmetro e curso de 86 mm nos manuais da GM. Passou a integrar a linha em 1987 e permaneceu até o encerramento da produção.',
};

const monzaMarket = {
  1992: {
    text: 'Em agosto de 1992, o Correio de Notícias registrava a pressão dos importados sobre as montadoras brasileiras. A própria Chevrolet preparava o Omega para substituir o Opala, enquanto o Monza atualizado seguia no meio da gama. Naquele cenário, a série Barcelona procurava chamar atenção com uma identidade visual ligada aos Jogos Olímpicos.',
    source: ['Correio de Notícias, lançamentos das montadoras em 1992', 'https://hemeroteca-pdf.bn.gov.br/325538/per325538_1992_00072.pdf#page=41'],
  },
  1984: {
    text: 'Em 21 de fevereiro, o Monza de número 100 mil saiu da fábrica de São Caetano do Sul. Era um hatch bege 1.8 a álcool. O Diário da Manhã registrou na mesma reportagem que a linha já tinha liderado as vendas em janeiro. A liderança se confirmou no acumulado de 1984.',
    source: ['Diário da Manhã, os primeiros 100 mil Monzas', 'https://hemeroteca.ihgg.org/publicacoes/DIARIO_DA_MANHA/1984/02/DIARIO_DA_MANHA_1984_02_29.pdf#page=8'],
  },
  1985: {
    text: 'No segundo ano de liderança do Monza, a Chevrolet abriu espaço para quem queria um hatch esportivo. O S/R chegou às lojas em setembro com bancos Recaro, suspensão mais firme e 1.8 a álcool com carburador de corpo duplo. Enquanto os compradores do sedã podiam procurar conforto e câmbio automático, o S/R apostava em outra experiência ao volante.',
    source: ['Quatro Rodas, lançamento e preparação do Monza S/R', 'https://quatrorodas.abril.com.br/carros-classicos/classicos-monza-hatch-iniciou-a-melhor-fase-da-chevrolet-no-brasil/'],
  },
  1988: {
    text: 'Nas revendas de Curitiba, a linha 1988 começou a chegar em outubro de 1987 com grade, faróis e lanternas redesenhados. No Classic SE, a coluna de direção passou a oferecer cinco posições. Segundo o revendedor ouvido pelo Correio de Notícias, o volante basculante ajudava tanto a ajustar a posição de dirigir como a entrar e sair do carro.',
    source: ['Correio de Notícias, chegada da linha Chevrolet 1988 às revendas', 'https://hemeroteca-pdf.bn.gov.br/325538/per325538_1987_01906.pdf#page=14'],
  },
  1990: {
    text: 'A edição 500 EF levou a injeção multiponto a uma viagem de 7.350 km, de São Paulo a Recife e de volta, num comparativo da Quatro Rodas com o Santana Executivo. A equipe preferiu o ar-condicionado e a visibilidade do 500 EF, mas achou mais macios os engates do Santana e melhor o espaço interno do Volkswagen.',
    source: ['Quatro Rodas, Monza 500 EF contra Santana Executivo', 'https://quatrorodas.abril.com.br/testes/grandes-comparativos-santana-executivo-x-monza-500-ef/'],
  },
  1995: {
    text: 'Em julho de 1995, a Folha de S.Paulo encontrou o Monza GL 2.0 básico novo por cerca de R$ 19 mil e o Vectra GLS 2.0 por R$ 28,7 mil. A diferença ajuda a entender por que havia espaço para os dois sedãs na mesma rede: o Monza ainda oferecia um Chevrolet médio 2.0 por um preço bem abaixo do Vectra GLS.',
    source: ['Folha de S.Paulo, preços do Monza e do Vectra em julho de 1995', 'https://www1.folha.uol.com.br/fsp/1995/7/23/veiculos/2.html'],
  },
};

const monzaRoadTests = [
  {
    year: 1986,
    text: 'Em fevereiro de 1986, a Quatro Rodas pôs o hatch S/R 1.8 a álcool diante do Gol GT e do Passat GTS. O Monza pesava 1.143 kg, contra 980 kg do Passat e 950 kg do Gol. Mesmo com preparação esportiva, ele tinha mais massa para acelerar. A diferença de peso ajuda a entender por que a potência, sozinha, dizia pouco sobre o resultado.',
    source: ['Quatro Rodas, Monza S/R contra Gol GT e Passat GTS', 'https://quatrorodas.abril.com.br/carros-classicos/chevrolet-monza-sr-classico/'],
  },
  {
    year: 1987, engine: '2.0',
    text: 'O 2.0 a álcool de 110 cv agradou à Quatro Rodas pela aceleração, pelas retomadas e pelo baixo ruído no teste de lançamento da linha 1987. Era a diferença que o motorista sentia ao ganhar velocidade sem ter de trocar de marcha a todo momento.',
    source: ['Quatro Rodas, teste de lançamento do motor 2.0', 'https://quatrorodas.abril.com.br/noticias/marcha-a-re-os-destaques-de-quatro-rodas-em-novembro-de/'],
  },
  {
    year: 1989, family: 'Classic SE',
    text: 'Na maratona de 30 horas da Quatro Rodas em Interlagos, o Classic 2.0 a gasolina foi elogiado pelo silêncio, pela suspensão e pelos freios. Ingo Hoffmann achou o câmbio manual longo e duro. A média foi de 118,83 km/h e o consumo de 5,84 km/l naquele ritmo de pista.',
    source: ['Quatro Rodas, maratona de 30 horas em Interlagos, setembro de 1989', 'https://quatrorodas.abril.com.br/testes/grandes-comparativos-a-maratona-de-30-horas-em-interlagos/'],
  },
  {
    year: 1990, family: 'SL/E', engine: '2.0',
    text: 'A durabilidade do 2.0 a álcool entrou em discussão no Longa Duração. Em um SL/E da Quatro Rodas, a concessionária retificou o motor em garantia aos 50 mil km. A revista comprou outro carro equivalente e encontrou sinais de retífica parcial antes do desmonte publicado em novembro de 1990. O primeiro reparo foi coberto pela garantia e o segundo teste voltou a levantar a questão.',
    source: ['Quatro Rodas, histórico dos dois testes de resistência do Monza 2.0', 'https://quatrorodas.abril.com.br/testes/longa-duracao/longa-duracao-passa-a-ser-um-teste-de-100-000-km/'],
  },
  {
    year: 1993, family: 'SL/E', engine: '2.0',
    text: 'Em julho de 1993 a Quatro Rodas colocou o SL/E 2.0 de 110 cv, com injeção e câmbio manual de cinco marchas, contra o Fiat Tempra 2.0. O Monza foi mais rápido de 0 a 100 km/h (11,46 s contra 12,16 s) e mais econômico na média (10,43 contra 9,73 km/l). Também saía mais barato na comparação da revista: US$ 19.506 contra US$ 20.535. O Tempra tinha um banco traseiro 8 cm mais largo e os comandos ficavam mais perto do motorista. A diferença de projeto aparecia no espaço e na ergonomia, mesmo com o Chevrolet ainda competitivo na pista.',
    source: ['Quatro Rodas, Monza SL/E 2.0 contra Fiat Tempra 2.0, julho de 1993', 'https://quatrorodas.abril.com.br/testes/grandes-comparativos-chevrolet-x-fiat-nos-anos-90/'],
  },
];

function monzaFirstYearsArticle(family) {
  const isSle = family === 'SL/E';
  return {
    history: [
      'Na Alemanha, ele chegou em 1981 como Opel Ascona C. No Brasil, ganhou o nome Chevrolet Monza e começou a ser vendido em 1982, como hatch de três portas. A ideia da GM com o Projeto J era desenvolver uma base comum para vários países. Aqui, ela serviu para colocar entre o Chevette e o Opala um médio de tração dianteira que disputasse compradores com o Volkswagen Passat e o Ford Corcel II.',
      'Em 1983, a chegada do sedã deu ao comprador a opção de um porta-malas separado e de duas ou quatro portas. O público que a GM mirava aparece na própria oferta: quem procurava mais espaço e conforto que nos compactos tinha agora um Chevrolet médio em três carrocerias. Naquele ano, quem tirou o Fusca da liderança foi o Chevette. O Monza tomou o primeiro lugar em 1984 e o manteve até 1986.',
      'Em julho de 1982, o hatch 1.6 custava Cr$ 2.196.000 na Quatro Rodas. Um ano depois, a tabela de usados do Diário da Manhã, de Goiânia, dá outra medida do preço: em novembro de 1983, um Monza 1983 aparecia na casa de Cr$ 2,7 milhões, um SL/E de Cr$ 3,4 milhões e um Chevette do mesmo ano de Cr$ 2,3 milhões.',
    ],
    design: [
      isSle
        ? 'O SL/E era a opção de acabamento superior da fase inicial. O hatch vermelho da foto é um SL/E 1.6 a álcool de 1983. Até nele, o retrovisor direito era opcional, um contraste com o que hoje se espera de um carro de acabamento mais caro.'
        : 'No hatch de estreia, a tampa traseira subia junto com o vidro, abrindo um vão maior para carregar a bagagem. No sedã, a bagagem ganhou um compartimento separado e a opção de quatro portas facilitou o acesso ao banco de trás. A foto mostra um hatch SL/E a álcool de 1983, o acabamento mais caro listado na tabela de usados de Goiânia.',
      'No hatch de lançamento, a imprensa destacou o banco traseiro rebatível em partes e os vidros traseiros basculantes entre os recursos de conforto. O Diário do Acre apontou um inconveniente: em piso ruim, as peças móveis produziam ruídos, crítica que o jornal também fazia ao Passat de três portas.',
      'O vermelho aparece no SL/E fotografado pela Quatro Rodas. Classificados de Cuiabá publicados em 1985 também registram um SL/E 1983 prata. Os classificados descrevem a cor como prata, sem informar o nome comercial da tinta.',
    ],
    mechanical: [
      'O 1.6 tinha quatro cilindros, 1.598 cm³ e carburador de corpo simples no hatch a gasolina que a Quatro Rodas avaliou em 1982. O motor ficava atravessado na dianteira e enviava força às rodas da frente por um câmbio manual de quatro marchas. A revista publicou 75 cv a 5.600 rpm e 12,4 kgf·m a 3.000 rpm na ficha desse carro.',
      'O ponto fraco era o desempenho. No comparativo de julho de 1982, o hatch 1.6 levou 17 segundos para chegar a 100 km/h e atingiu 147,5 km/h, ficando atrás do Passat e do Corcel nas duas provas. A revista mediu 8,4 km/l na cidade e 13,1 km/l na estrada. Esses números são do hatch a gasolina testado no lançamento.',
      'O 1.8 de 86 cv já apareceu na linha 1983 para dar mais fôlego ao Monza. Assim, o comprador podia manter a proposta do carro e escolher um motor mais forte. O hatch 1.8 a álcool entrou para a história da fábrica em fevereiro de 1984: foi a configuração do centésimo milésimo Monza a sair de São Caetano do Sul.',
    ],
    references: [
      ['Chevrolet, o Projeto J e a estreia do Monza no Brasil', 'https://news.chevrolet.com.br/newsroom.detail.html/Pages/news/br/pt/2025/feb/0207-100carros.html'],
      ['Ipea, desenvolvimento internacional do Projeto J', 'https://repositorio.ipea.gov.br/bitstream/11058/16256/1/TD_3044_web.pdf#page=32'],
      ['Quatro Rodas, medições e preço do hatch 1.6 em julho de 1982', 'https://quatrorodas.abril.com.br/carros-classicos/classicos-monza-hatch-iniciou-a-melhor-fase-da-chevrolet-no-brasil/'],
      ['Revista Brasileira de Economia, vendas de automóveis no Brasil', 'https://periodicos.fgv.br/rbe/article/download/748/1743/4756#page=19'],
      ['Diário da Manhã, tabela de usados em Goiânia, novembro de 1983', 'https://hemeroteca.ihgg.org/publicacoes/DIARIO_DA_MANHA/1983/11/DIARIO_DA_MANHA_1983_11_20.pdf#page=31'],
      ['Diário do Acre, avaliação do hatch no lançamento', 'https://hemeroteca-pdf.bn.gov.br/764701/per764701_1982_00054.pdf#page=8'],
      ['Jornal do Dia, Monza SL/E 1983 prata nos classificados de Cuiabá', 'https://hemeroteca-pdf.bn.gov.br/581577/per581577_1985_02142.pdf#page=10'],
      ['Diário da Manhã, o centésimo milésimo Monza, fevereiro de 1984', 'https://hemeroteca.ihgg.org/publicacoes/DIARIO_DA_MANHA/1984/02/DIARIO_DA_MANHA_1984_02_29.pdf#page=8'],
    ],
  };
}

function monzaArticleFor(year, version) {
  const match = version.match(/^(?:(.+) )?(1\.6|1\.8|2\.0)( AT)?$/);
  if (!match || !monzaPeriods[year]) return null;
  const [, family = '', engine, automatic] = match;
  if (!Object.hasOwn(monzaFamilies, family)) return null;

  if (year === 1983 && engine === '1.6' && !automatic && ['', 'SL/E'].includes(family)) {
    return monzaFirstYearsArticle(family);
  }

  const { role, finish } = monzaFamilies[family];
  const conflict = year === 1994 && family === 'Classic SE';
  let fuel = year <= 1990
    ? 'A linha ainda usava carburador.'
    : 'A injeção EFI monoponto dosava combustível no corpo de borboleta. Motores a gasolina e a álcool tinham calibrações próprias.';
  if (year === 1991) fuel = 'O ano-modelo coincide com a transição de alimentação. É preciso confirmar pela documentação do exemplar se ele saiu com carburador ou injeção.';
  if (family === 'Classic SE' && year >= 1991) fuel = 'O Classic SE teve configurações de alimentação distintas durante a transição. Sem o código do motor ou a documentação do exemplar, a designação da ficha não basta para distinguir os sistemas.';
  if (year === 1987) fuel += engine === '1.8'
    ? ' O manual de 1987 lista 95 cv líquidos para o 1.8 a gasolina e para o 1.8 a álcool, atingidos a 5.800 e 5.600 rpm, respectivamente.'
    : ' Para o 2.0 daquele ano, o manual lista 99 cv líquidos a gasolina e 110 cv a álcool, ambos a 5.600 rpm.';
  const transmission = automatic
    ? 'A sigla AT indica câmbio automático. O manual de 1987 documenta uma caixa automática de três marchas na linha. As relações e a aplicação para este ano dependem da edição do manual.'
    : null;
  const market = monzaMarket[year];
  const roadTest = monzaRoadTests.find(test => test.year === year &&
    (!test.family || test.family === family) && (!test.engine || test.engine === engine));
  const notes = conflict
    ? 'O catálogo do acervo inclui esta ficha como 1994. A cronologia consultada indica que a última linha do Classic SE foi 1993. O ano-modelo e a configuração desta entrada ainda precisam de confirmação em documentação de fábrica.'
    : null;
  const references = ['historia', 'cronologia'];
  if (['Barcelona', 'Club', 'Hi-Tech'].includes(family)) references.push('series');
  if (year >= 1991) references.push('transicao');
  if (engine !== '1.6') references.push('manual87');
  if (engine === '1.8' || year === 1988) references.push('teste82');
  if (automatic) references.push('cambio87');
  if (year === 1990) references.push('gm500');
  if (year >= 1994) references.push('catalogo');

  return {
    history: [monzaPeriods[year], role, market?.text].filter(Boolean),
    design: [finish, notes].filter(Boolean),
    mechanical: [monzaEngines[engine], fuel, transmission, roadTest?.text].filter(Boolean),
    references: [...references.map(key => monzaSources[key]), market?.source, roadTest?.source].filter(Boolean),
  };
}
