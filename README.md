# Classic Cars Atlas

*Exploring the golden age of automobiles.*

Museu digital independente de história automobilística, em português do Brasil. O acervo parte dos automóveis para explorar as pessoas, as empresas e as ideias por trás deles. A prioridade é aprofundar cada tema antes de ampliar o catálogo.

## Como o acervo se organiza

Os artigos são interligados. Um percurso possível começa na Chevrolet, chega ao Monza e segue para o motor GM Família II, o ciclo Otto e a termodinâmica. Cada assunto pode ganhar um artigo próprio, com links para os temas relacionados.

O acervo pode reunir fabricantes e suas trajetórias, modelos e versões, engenharia e física, design, personalidades, história e geografia, publicidade, cultura e automobilismo. Catálogos, manuais, patentes, fotografias e publicações de época contextualizam os artigos.

## O que já está no site

- [Chevrolet](artigos/chevrolet.html) reúne a história inicial da fabricante, da fundação em Detroit à expansão internacional, com referências por seção ao documento histórico da GM.
- A [página inicial](index.html) apresenta os automóveis e artigos do acervo. O [catálogo do Monza](automoveis/monza.html) lista 52 versões por ano-modelo. Os anos ficam à esquerda, a caixa de versões abre sobre o conteúdo, e a ficha selecionada aparece na área à direita. Os menus abrem com o mouse, por toque ou pelo teclado.
- O Monza GLS 2.0 de 1995 e o [GLS 2.0 de 1996](automoveis/monza-gls-1996.html) já têm dados técnicos cadastrados. A página de 1996 inclui seções para história, design e equipamentos, ficha técnica, motor e desempenho, cores, publicidade e referências.
- O [guia de torque e potência](artigos/torque-e-potencia.html) explica os conceitos, a relação com a rotação do motor e como as curvas são medidas.

## Por onde a pesquisa começa

A Chevrolet abre a pesquisa editorial. A leitura inicial é o relato institucional de 2014, que concentra a atenção na trajetória da marca nos Estados Unidos e na expansão internacional. [Chevrolet – the Story of a Global Brand (PDF da GM)](https://media.gm.com/content/dam/Media/images/INTL/chevrolet/company-tab/2014/history/chevrolet_history_en_2014.pdf)

A partir da visão geral, cada tema pode se desdobrar em um artigo. Louis Chevrolet, William Durant, a incorporação à GM, a origem do emblema e a história da Chevrolet no Brasil são possíveis pontos de partida. A trajetória brasileira pode levar ao Monza e, depois, às versões e aos conceitos de engenharia.

A pesquisa prioriza documentos originais e cruza fontes quando possível. Os artigos devem registrar autoria, datas e referências com edição e página quando disponíveis, sinalizar informações incertas ou divergentes e respeitar os direitos de uso dos materiais históricos.

## Expansão do projeto

- **Acervo e descoberta.** Biblioteca histórica, pesquisa avançada, mapa de conhecimento, linhas do tempo, mapas históricos e árvores genealógicas de motores, plataformas e automóveis.
- **Exploração interativa.** Cores de fábrica, anatomia de componentes, simuladores de física e mecânica e comparação entre veículos, tecnologias e épocas.
- **Comunidade.** Sugestões de novos assuntos e votação para orientar futuras pesquisas.

Pesquisa, programação e arte avançam em paralelo. O projeto também serve como ambiente de aprendizado em desenvolvimento web, engenharia de dados, busca, grafos, visualização e infraestrutura. A proposta é publicar uma primeira versão funcional e ampliar o acervo gradualmente. A meta é manter o acesso público e gratuito.

## Tecnologias e execução local

- `index.html` é a página inicial.
- `artigos/` reúne os textos do acervo.
- `automoveis/` reúne o catálogo e as fichas dos veículos.
- `assets/` contém os estilos, scripts, imagens e fontes.

A versão atual usa HTML, CSS e JavaScript. Astro, TypeScript, Markdown ou MDX, PostgreSQL ou Supabase e Cloudflare Pages estão em avaliação para etapas futuras. Git e GitHub fazem parte da proposta de versionamento, e a escolha da hospedagem depende dos limites dos planos gratuitos.

No PowerShell, na pasta do projeto, execute:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abra [o site local](http://127.0.0.1:8000/) no navegador. Para parar o servidor, pressione `Ctrl+C`.
