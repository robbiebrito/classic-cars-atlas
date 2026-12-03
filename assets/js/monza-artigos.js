const monzaSources = {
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
  1987: 'Na linha 1987, o 2.0 se tornou uma alternativa ao 1.8. A chegada da cilindrada maior permitiu à Chevrolet diferenciar as configurações por motorização, além de acabamento e transmissão.',
  1988: 'A linha 1988 ainda usava a carroceria anterior à reestilização de 1991. O Classic SE ficava no topo, enquanto o SL/E oferecia mais de uma opção de motor. Uma sigla de acabamento por si só não identifica a mecânica.',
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
  '1.8': 'O 1.8 manteve os quatro cilindros em linha e a montagem transversal. O manual de 1987 registra 1.796 cm³. Essa cilindrada ampliou a oferta em relação ao 1.6 inicial.',
  '2.0': 'O 2.0 de quatro cilindros em linha tinha 1.998 cm³, com diâmetro e curso de 86 mm nos manuais da GM. Passou a integrar a linha em 1987 e permaneceu até o encerramento da produção.',
};

function monzaArticleFor(year, version) {
  const match = version.match(/^(?:(.+) )?(1\.6|1\.8|2\.0)( AT)?$/);
  if (!match || !monzaPeriods[year]) return null;
  const [, family = '', engine, automatic] = match;
  if (!Object.hasOwn(monzaFamilies, family)) return null;

  const { role, finish } = monzaFamilies[family];
  const conflict = year === 1994 && family === 'Classic SE';
  let fuel = year <= 1990
    ? 'Esta configuração pertence à fase carburada da linha.'
    : 'A injeção EFI monoponto dosava combustível no corpo de borboleta. Motores a gasolina e a álcool tinham calibrações próprias.';
  if (year === 1991) fuel = 'O ano-modelo coincide com a transição de alimentação. É preciso confirmar pela documentação do exemplar se ele saiu com carburador ou injeção.';
  if (family === 'Classic SE' && year >= 1991) fuel = 'O Classic SE teve configurações de alimentação distintas durante a transição. Sem o código do motor ou a documentação do exemplar, a designação da ficha não basta para distinguir os sistemas.';
  if (year === 1987) fuel += engine === '1.8'
    ? ' O manual de 1987 lista 95 cv líquidos para o 1.8 a gasolina e para o 1.8 a álcool, atingidos a 5.800 e 5.600 rpm, respectivamente.'
    : ' Para o 2.0 daquele ano, o manual lista 99 cv líquidos a gasolina e 110 cv a álcool, ambos a 5.600 rpm.';
  const transmission = automatic
    ? 'A sigla AT indica câmbio automático. O manual de 1987 documenta uma caixa automática de três marchas na linha. As relações e a aplicação para este ano dependem da edição do manual.'
    : 'A ficha não traz a sigla AT. A documentação do exemplar é a referência para confirmar a caixa e suas relações, que variaram conforme ano, motor e configuração.';
  const notes = conflict
    ? 'O catálogo do acervo inclui esta ficha como 1994. A cronologia consultada indica que a última linha do Classic SE foi 1993. O ano-modelo e a configuração desta entrada ainda precisam de confirmação em documentação de fábrica.'
    : 'Ano-modelo, combustível e acabamento são dados distintos. Os itens descritos para a família devem ser cruzados com o manual ou material de venda do ano para identificar os equipamentos de uma unidade específica.';
  const references = ['historia', 'cronologia'];
  if (['Barcelona', 'Club', 'Hi-Tech'].includes(family)) references.push('series');
  if (year >= 1991) references.push('transicao');
  if (engine !== '1.6') references.push('manual87');
  if (automatic) references.push('cambio87');
  if (year === 1990) references.push('gm500');
  if (year >= 1994) references.push('catalogo');

  return {
    history: [monzaPeriods[year], role],
    design: [finish, notes],
    mechanical: [monzaEngines[engine], fuel, transmission],
    references: references.map(key => monzaSources[key]),
  };
}
