const appData = {
  // Configuração e metas do usuário
  user: {
    dailyGoalMinutes: 60,
    testDate: "2026-11-08", // Exemplo de data da prova
  },

  // Resumos de estudo (Pílulas)
  studyMaterials: [
    {
      "id": "resumo_1",
      "topic": "Exame de Suficiência CFC",
      "title": "Dicas Estratégicas: Ética, Auditoria e Finanças",
      "content": "<h3>Foco na Prova da FGV</h3><p>O Exame de Suficiência do CFC (Conselho Federal de Contabilidade) organizado pela FGV exige forte capacidade interpretativa [1].</p><ul><li><b>Matemática Financeira:</b> Domine a fórmula de juros compostos (M = C*(1+i)^t) [2].</li><li><b>Auditoria Contábil (NBC TA 530):</b> Atenção à amostragem estatística, sendo comum a cobrança de probabilidade simples em testes sobre notas fiscais [3].</li><li><b>Ética Profissional (NBC PG 01):</b> Lembre-se de que a 'aplicação de salvaguardas' é uma atenuante, enquanto infrações graves ou que maculem a imagem da profissão são agravantes [4].</li></ul>",
      "readTimeMinutes": 5
    }
  ],
  "questions": [
    {
      "id": "q_01",
      "year": 2024,
      "exam": "2024.1",
      "topic": "Língua Portuguesa Aplicada",
      "text": "Os adjetivos podem representar estados, características, qualidades ou relações. Assinale a frase em que o adjetivo sublinhado indica um estado.",
      "options": [
        "A) Profetizar o futuro não é difícil, mas é perigoso.",
        "B) Para o homem trabalhador, o tempo é elástico.",
        "C) Estamos sempre preocupados com o que vai acontecer.",
        "D) O futuro é a mais valiosa fonte de renda da imaginação."
      ],
      "correctAnswerIndex": 2,
      "explanation": "A alternativa C está correta pois 'preocupados' é um adjetivo que denota um estado transitório e momentâneo (algo que não é inerente ao ser, mas que ele 'esteja') [5]. Nas outras alternativas, 'difícil', 'perigoso', 'trabalhador' e 'valiosa' expressam características permanentes ou qualidades intrínsecas (algo que se 'é') [6]."
    },
    {
      "id": "q_02",
      "year": 2024,
      "exam": "2024.1",
      "topic": "Matemática Financeira",
      "text": "Um determinado investimento foi realizado em 31/12/20X1, sob o regime de juros compostos, cuja taxa era de 2% ao mês. O aporte inicial foi de R$ 12.000. O valor total dos juros obtidos na operação, se ela for liquidada em 31/12/20X2, é de",
      "options": [
        "A) R$ 15.218,90.",
        "B) R$ 14.880,00.",
        "C) R$ 3.218,90.",
        "D) R$ 2.880,00."
      ],
      "correctAnswerIndex": 2,
      "explanation": "Para encontrar os juros, primeiro calculamos o montante com a fórmula M = C * (1 + i)^t [2]. O prazo (t) de 31/12/20X1 a 31/12/20X2 é de 12 meses [2]. Logo, M = 12.000 * (1 + 0,02)^12 = 12.000 * 1,2682 = 15.218,90 [2]. Os juros obtidos são a diferença entre o Montante e o Capital (J = M - C) [2]. Portanto, J = 15.218,90 - 12.000 = R$ 3.218,90 [7]."
    },
    {
      "id": "q_03",
      "year": 2024,
      "exam": "2024.1",
      "topic": "Auditoria Contábil",
      "text": "Uma firma de auditoria foi contratada para realizar um trabalho em uma empresa do ramo automobilístico. Os auditores independentes definiram, em seu processo de amostragem, que irão selecionar a partir do método aleatório (disposto como um dos principais pela NBC TA 530 – Amostragem) apenas uma nota fiscal de venda por mês para sua posterior análise. Para o mês de novembro de 20X1, as notas fiscais de venda foram assim distribuídas: Cor do veículo / Tipo de câmbio: Preto/Manual (5), Preto/Automático (7), Prateado/Manual (7), Prateado/Automático (6). Considerando o exposto, a probabilidade de que seja selecionada uma nota fiscal referente à venda de um veículo de cor preta e de câmbio manual na amostragem de novembro de 20X1 é igual a",
      "options": [
        "A) 5%.",
        "B) 20%.",
        "C) 25%.",
        "D) 50%."
      ],
      "correctAnswerIndex": 1,
      "explanation": "A probabilidade é o número de casos que procuramos dividido pelo total de casos possíveis [8]. O espaço amostral tem um total de 25 notas fiscais (5 + 7 + 7 + 6 = 25) [3]. A quantidade de veículos de cor preta e câmbio manual é 5 [3]. Assim, a probabilidade é P = 5 / 25 = 0,2, o que equivale a 20% [3]."
    },
    {
      "id": "q_04",
      "year": 2024,
      "exam": "2024.1",
      "topic": "Legislação e Ética Profissional",
      "text": "Na aplicação das sanções éticas, avalie os itens a seguir: I. A gravidade da infração. II. A punição ética anterior transitada em julgado. III. A aplicação de salvaguardas. IV. A ação ou omissão que macule publicamente a imagem do contador. Podem ser considerados agravantes os itens",
      "options": [
        "A) I e II, apenas.",
        "B) I, II e III.",
        "C) I, II e IV.",
        "D) II, III e IV."
      ],
      "correctAnswerIndex": 2,
      "explanation": "De acordo com o item 22 da NBC PG 01 (Código de Ética Profissional do Contador), são consideradas agravantes: ação ou omissão que macule publicamente a imagem do contador (IV), punição ética anterior transitada em julgado (II) e a gravidade da infração (I) [4]. A aplicação de salvaguardas (III) compreende, na verdade, uma espécie de sanção ética atenuante [4]."
    },
    {
      "id": "q_05",
      "year": 2024,
      "exam": "2024.1",
      "topic": "Legislação e Ética Profissional",
      "text": "Avalie, com base no Código de Ética do contador, se os deveres do contador incluem, entre outros: I. exercer a profissão com zelo, diligência, honestidade e capacidade técnica, observando as Normas Brasileiras de Contabilidade e a legislação vigente, resguardando o interesse público, os interesses de seus clientes ou empregadores, sem prejuízo da dignidade e independência profissionais; II. recusar sua indicação em trabalho quando reconheça não se achar capacitado para a especialização requerida; III. guardar sigilo sobre o que souber em razão do exercício profissional, inclusive no âmbito do serviço público, ressalvados os casos previstos em lei ou quando solicitado por autoridades competentes. Está correto o que se afirma em:",
      "options": [
        "A) I e II, apenas.",
        "B) I e III, apenas.",
        "C) II e III, apenas.",
        "D) I, II e III."
      ],
      "correctAnswerIndex": 3,
      "explanation": "Todos os itens estão corretos e correspondem literalmente aos deveres do contador expressamente previstos no item 4 da NBC PG 01 - Código de Ética Profissional do Contador [9]."
    },
    {
      "id": "q_custos_01",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "A Euza Batista Modas é uma indústria têxtil que confecciona apenas calças. No mês de maio de 2024, apresentou os seguintes dados a respeito da sua produção (Padrão x Real):\n- Tecido Jeans: Qtd Padrão 1,50m a R$ 45,00 / Qtd Real 2,00m a R$ 55,00;\n- Botão: Qtd Padrão 3,00un a R$ 6,55 / Qtd Real 6,00un a R$ 5,47;\n- Linha: Qtd Padrão 220,00m a R$ 0,15 / Qtd Real 290,00m a R$ 0,11.\nA gestora da companhia tem por costume utilizar o método de custo padrão para tomar suas decisões. A partir dos dados apresentados, assinale a principal conclusão a respeito da variação dos insumos de produção.",
      "options": [
        "A) Todas as variações foram desfavoráveis.",
        "B) Todas as variações de quantidade foram desfavoráveis.",
        "C) As variações de custo unitário dos itens botão e linha foram desfavoráveis.",
        "D) O tecido jeans foi o único insumo da produção que teve variações favoráveis."
      ],
      "correctAnswerIndex": 1,
      "explanation": "A alternativa B está correta. A variação de quantidade é calculada por (Quantidade Real - Quantidade Padrão) multiplicada pelo Preço Padrão. Tecido: (2,00 - 1,50) * 45,00 = 22,50 (Desfavorável); Botão: (6,00 - 3,00) * 6,55 = 19,65 (Desfavorável); Linha: (290,00 - 220,00) * 0,15 = 10,50 (Desfavorável). Como se utilizou mais material que o padrão para todos os itens, todas as variações de quantidade foram desfavoráveis. A alternativa A e C estão incorretas, pois a variação de preço para Botões e Linhas foi favorável (Preço Real menor que o Padrão). A alternativa D está errada pois o tecido teve variações exclusivamente desfavoráveis."
    },
    {
      "id": "q_custos_02",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "Observe a seguinte definição: 'Conceito fundamental de finanças e economia que diz respeito aos benefícios que podem ser perdidos quando uma opção é escolhida em detrimento de outra; em outras palavras, ele representa o valor da melhor opção a ser considerada após a tomada de decisão'. A definição é referente a:",
      "options": [
        "A) Custo Controlável.",
        "B) Custo de Oportunidade.",
        "C) Custo Perdido.",
        "D) Custos Imputados."
      ],
      "correctAnswerIndex": 1,
      "explanation": "A alternativa B está correta. O 'custo de oportunidade' é exatamente a medida dos benefícios sacrificados ao se optar por uma alternativa em detrimento de outra. Por outro lado, custo controlável refere-se àquele em que o gestor possui poder de interferência; custo perdido (ou 'sunk cost') é um custo já incorrido e irrelevante para a tomada de decisão no presente; e custo imputado refere-se a custos contabilizados de forma gerencial, como a remuneração pelo uso de capital próprio, que não geram um fluxo de caixa efetivo."
    },
    {
      "id": "q_custos_03",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "Uma fábrica de brinquedos produz dois tipos de carrinhos: com quatro portas e com duas portas. A demanda mensal de cada tipo de carrinho é de 200 e de 250 unidades, respectivamente. Além disso, o preço de venda e o custo variável unitário de cada tipo de carrinho são os seguintes:\n- Quatro portas: Preço de venda R$ 100, Custo variável R$ 40;\n- Duas portas: Preço de venda R$ 70, Custo variável R$ 30.\nEm janeiro de 2024, a fábrica tinha 900 portas para a produção dos carrinhos que seriam vendidos em fevereiro e não era possível realizar compras adicionais. Com o objetivo de maximização do resultado, assinale a opção que indica, respectivamente, o número de carrinhos de quatro e de duas portas que devem ser produzidos.",
      "options": [
        "A) 100 e 250.",
        "B) 200 e 250.",
        "C) 225 e zero.",
        "D) 800 e 50."
      ],
      "correctAnswerIndex": 0,
      "explanation": "A alternativa A está correta. Trata-se de uma decisão com fator restritivo (portas disponíveis = 900). A Margem de Contribuição (MC) do 'Quatro portas' é R$ 60 (100 - 40), o que resulta em uma MC por porta de R$ 15 (60 / 4). A MC do 'Duas portas' é R$ 40 (70 - 30), com uma MC por porta de R$ 20 (40 / 2). Como o carrinho de duas portas gera maior lucro por recurso restrito, a empresa deve maximizar sua produção primeiro: 250 unidades x 2 portas = 500 portas consumidas. Sobram 400 portas (900 - 500) para o outro produto, que serão suficientes para fabricar 100 unidades (400 / 4) do carrinho de quatro portas. O mix será 100 (quatro portas) e 250 (duas portas)."
    },
    {
      "id": "q_custos_04",
      "year": 2023,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "Sobre a classificação e a nomenclatura aplicadas à Contabilidade de Custos, analise as afirmativas a seguir.\nI. O custo de determinado insumo é classificado como 'direto' quando for necessário alocá-lo de forma estimada aos produtos acabados.\nII. O conceito de 'custos de transformação' engloba todos os gastos incorridos pela entidade no processo de transformação da matéria-prima em um produto acabado, ou seja, os custos com mão de obra direta e os custos indiretos de produção.\nIII. Quando o custo total de determinado insumo varia de forma diretamente proporcional à quantidade produzida no período, estaremos diante do conceito de custo variável.\nEstá correto o que se afirma em:",
      "options": [
        "A) I, II e III.",
        "B) II, apenas.",
        "C) III, apenas.",
        "D) II e III, apenas."
      ],
      "correctAnswerIndex": 3,
      "explanation": "A alternativa D está correta. O item I está incorreto porque o custo é 'indireto' (e não direto) quando precisa ser rateado ou alocado por estimativa aos produtos; os custos diretos são atribuídos objetivamente ao produto. O item II está correto, pois o 'Custo de Transformação' (ou Custo de Conversão) representa o esforço despendido pela empresa em transformar a matéria-prima e os demais materiais diretos em produto acabado, e compreende o Custo da Mão de Obra Direta e os Custos Indiretos de Fabricação. O item III está correto, já que essa é a própria definição de custos variáveis, que se alteram de acordo com o volume de produção."
    },
    {
      "id": "q_custos_05",
      "year": 2023,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "Trata-se do método de custeio derivado da aplicação do Princípio da Competência, sendo o único aceito pela legislação fiscal brasileira para apuração do resultado do exercício. Nessa configuração de custeio, os gastos incorridos na produção de produtos acabados, sejam fixos, variáveis, diretos ou indiretos, não são levados ao resultado enquanto não houver a venda dos referidos produtos. As informações se referem ao Custeio:",
      "options": [
        "A) RKW.",
        "B) Total.",
        "C) Direto.",
        "D) Por Absorção."
      ],
      "correctAnswerIndex": 3,
      "explanation": "A alternativa D está correta. O Custeio por Absorção é o único método plenamente aceito pela legislação fiscal no Brasil (Regulamento do Imposto de Renda) e atende aos Princípios Contábeis. Ele consiste em integrar (absorver) todos os custos relativos ao processo produtivo — diretos, indiretos, fixos e variáveis — aos estoques dos produtos, não sendo reconhecidos como despesa do período até que efetivamente ocorra a venda (CMV). O método 'Direto' ou Variável, embora útil gerencialmente, joga os custos fixos inteiramente para o resultado e não atende à legislação tributária e societária para apresentação das demonstrações contábeis externas."
    },
    {
      "id": "q_custos_06",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "A Indústria W produz somente os produtos A, B e C e trabalhou com sua capacidade normal de produção. As informações seguintes foram coletadas na gerência de custos da Indústria W e se referem aos dados de produção dos produtos A, B e C no mês de abril/2022.\nCustos Indiretos de Produção Fixos / Total no mês:\n- Manutenção das Instalações Fabris: R$ 20.000,00\n- Aluguel: R$ 15.000,00\n- Energia Elétrica: R$ 25.000,00\nTodo o processo de produção dos produtos A, B e C passa por três departamentos existentes na Indústria W. A indústria utiliza o critério de departamentalização para alocação dos Custos Indiretos de Produção Fixos a esses produtos e tais custos são assim distribuídos por departamento:\nDistribuído por Departamento 1 / Departamento 2 / Departamento 3\n- Manutenção: 100h / 50h / 50h\n- Aluguel: 50m² / 50m² / 150m²\n- Energia: 200 kWh / 300 kWh / 500 kWh\nA Indústria W utiliza as seguintes proporções para distribuição dos custos departamentais aos Produtos A, B e C: Produto A (5% Dep1, 30% Dep2, 40% Dep3); Produto B (25% Dep1, 15% Dep2, 40% Dep3); Produto C (70% Dep1, 55% Dep2, 20% Dep3).\nCustos Diretos de Produção Variáveis / Total no mês (Mão de Obra / Matéria-Prima):\n- Produto A: MOD R$ 15.000,00 / MP R$ 6.000,00\n- Produto B: MOD R$ 17.000,00 / MP R$ 21.000,00\n- Produto C: MOD R$ 42.000,00 / MP R$ 58.000,00\nConsiderando única e exclusivamente as informações apresentadas, assinale a alternativa que evidencia, respectivamente, o custo total para produzir 1.000 unidades de cada um dos produtos A, B e C no mês de abril/2022.",
      "options": [
        "A) R$ 37.150,00; R$ 55.425,00; R$ 126.425,00.",
        "B) R$ 41.000,00; R$ 58.000,00; R$ 120.000,00.",
        "C) R$ 41.000,00; R$ 53.000,00; R$ 125.000,00.",
        "D) R$ 39.000,00; R$ 53.000,00; R$ 126.000,00."
      ],
      "correctAnswerIndex": 0,
      "explanation": "A alternativa A está correta. Primeiro calculamos os Custos Indiretos de Produção (CIP) por departamento: Manutenção (Dep1: 10k, Dep2: 5k, Dep3: 5k); Aluguel (Dep1: 3k, Dep2: 3k, Dep3: 9k); Energia (Dep1: 5k, Dep2: 7,5k, Dep3: 12,5k). Totais por departamento: Dep1 = R$ 18.000, Dep2 = R$ 15.500, Dep3 = R$ 26.500. Rateando para os produtos conforme as porcentagens: Produto A recebe R$ 900 (Dep1) + R$ 4.650 (Dep2) + R$ 10.600 (Dep3) = R$ 16.150 de CIF. Produto B recebe R$ 4.500 + R$ 2.325 + R$ 10.600 = R$ 17.425 de CIF. Produto C recebe R$ 12.600 + R$ 8.525 + R$ 5.300 = R$ 26.425 de CIF. Somando aos custos diretos (MOD + MP), o Produto A totaliza R$ 21.000 + R$ 16.150 = R$ 37.150. Produto B: R$ 38.000 + R$ 17.425 = R$ 55.425. Produto C: R$ 100.000 + R$ 26.425 = R$ 126.425."
    },
    {
      "id": "q_custos_07",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "Uma pequena indústria fabrica somente três produtos: produto A, produto B e produto C. Apesar de serem produtos distintos, eles têm em sua composição a matéria-prima X. O custo da matéria-prima X é de R$ 2,00 por kg e, no mês de fevereiro de 2022, o consumo dessa matéria-prima para produzir cada um dos produtos foi: Produto A (6 kg/unidade), Produto B (2 kg/unidade) e Produto C (8 kg/unidade). A pequena indústria produziu 1.000 unidades de cada produto. O total dos Custos Fixos Indiretos de fabricação foi de R$ 43.000,00, rateado assim: 30% para o Produto A, 35% para o Produto B e 35% para o Produto C. O Custo Total da mão de obra direta foi de R$ 40.000,00, distribuído: 25% para A, 30% para B e 45% para C. Assinale a alternativa que evidencia o custo unitário de cada unidade do produto A, produto B e produto C, respectivamente.",
      "options": [
        "A) R$ 22,90; R$ 27,05; R$ 33,05.",
        "B) R$ 24,90; R$ 19,05; R$ 31,05.",
        "C) R$ 34,90; R$ 16,00; R$ 49,05.",
        "D) R$ 34,90; R$ 31,05; R$ 49,05."
      ],
      "correctAnswerIndex": 3,
      "explanation": "A alternativa D está correta. Passo 1) Custo da Matéria-prima (MP) por unidade: Prod A = 6kg * R$ 2 = R$ 12; Prod B = 2kg * R$ 2 = R$ 4; Prod C = 8kg * R$ 2 = R$ 16. Passo 2) Rateio de Custos Fixos Indiretos (CIF) totais: Prod A (30% de 43k) = 12.900; Prod B (35%) = 15.050; Prod C (35%) = 15.050. Unitário de CIF (dividindo por 1.000 unidades): Prod A = R$ 12,90; Prod B = R$ 15,05; Prod C = R$ 15,05. Passo 3) Rateio Mão de obra direta (MOD) totais: Prod A (25% de 40k) = 10.000; Prod B (30%) = 12.000; Prod C (45%) = 18.000. Unitário de MOD: Prod A = R$ 10,00; Prod B = R$ 12,00; Prod C = R$ 18,00. Passo 4) Soma do custo unitário (MP + CIF unitário + MOD unitária): Prod A (12 + 12,90 + 10 = R$ 34,90); Prod B (4 + 15,05 + 12 = R$ 31,05); Prod C (16 + 15,05 + 18 = R$ 49,05)."
    },
    {
      "id": "q_custos_08",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "As informações seguintes foram coletadas na gerência de custos da Indústria A e se referem aos dados de produção e venda dos produtos Z e W no mês de fevereiro de 2022.\nCustos Diretos: Produto Z (MOD R$ 20.000,00; Matéria-prima R$ 28.000,00); Produto W (MOD R$ 30.000,00; Matéria-prima R$ 42.000,00).\nCustos Indiretos de Produção Fixos: Manutenção de instalações R$ 18.000,00; Outros custos R$ 37.000,00. (Total CIF: R$ 55.000,00).\nA produção total (Produto Z: 20.000 kg; Produto W: 30.000 kg) foi completamente vendida no mês aos preços de R$ 2,40/kg (Z) e R$ 0,80/kg (W). A indústria utiliza os custos totais com mão de obra direta como critério de rateio dos custos indiretos da produção. Considerando o custeio por absorção, assinale o Resultado Bruto apurado pela indústria com a venda de toda a produção.",
      "options": [
        "A) -R$ 48.000,00",
        "B) R$ 72.000,00",
        "C) -R$ 85.000,00",
        "D) -R$ 103.000,00"
      ],
      "correctAnswerIndex": 3,
      "explanation": "A alternativa D está correta. A receita total de vendas foi de R$ 48.000,00 para Z (20.000 * 2,40) e R$ 24.000,00 para W (30.000 * 0,80), totalizando R$ 72.000,00. O total de Custos Indiretos de Fabricação (CIF) foi de R$ 55.000,00 (18k + 37k). Os Custos Diretos totais (MOD + MP) foram R$ 48.000,00 para Z e R$ 72.000,00 para W. O custo total da produção absorvido = R$ 48.000 (Direto Z) + R$ 72.000 (Direto W) + R$ 55.000 (CIF total) = R$ 175.000,00. Como toda a produção foi vendida, o Custo das Mercadorias Vendidas (CMV) é igual ao custo de produção apurado de R$ 175.000,00. O Resultado Bruto é a Receita Total menos o CMV: R$ 72.000,00 - R$ 175.000,00 = Prejuízo de R$ 103.000,00 (-R$ 103.000,00)."
    },
    {
      "id": "q_custos_09",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "Determinada empresa industrial, que produz dois tipos de produtos: chinelo azul e chinelo amarelo, está estruturada em três departamentos: Alfa, Beta e Gama. O departamento Gama não possui vínculo direto com a fabricação dos dois produtos, mas presta serviço aos outros dois departamentos. Gastos por departamento: Alfa R$ 3.000,00; Beta R$ 4.000,00; Gama R$ 9.000,00. O departamento Gama prestou 200 serviços ao Alfa e 100 serviços ao Beta. As porcentagens de horas de trabalho aplicadas na produção são: Alfa (60% azul, 40% amarelo) e Beta (40% azul, 60% amarelo). Considerando o método de alocação de custos por departamentos (Custeio Baseado em Atividades/Departamentalização), assinale os custos totais indiretos a serem alocados à produção de chinelo azul e chinelo amarelo, respectivamente.",
      "options": [
        "A) R$ 8.200,00; R$ 7.800,00",
        "B) R$ 3.400,00; R$ 2.600,00",
        "C) R$ 4.800,00; R$ 4.200,00",
        "D) R$ 3.000,00; R$ 4.000,00"
      ],
      "correctAnswerIndex": 0,
      "explanation": "A alternativa A está correta. Primeiro distribui-se o custo do departamento Gama (R$ 9.000,00) para os departamentos de produção. Foram 300 serviços prestados no total (200 Alfa e 100 Beta). Alfa recebe 200/300 * R$ 9.000 = R$ 6.000. Beta recebe 100/300 * R$ 9.000 = R$ 3.000. O custo total realocado do departamento Alfa passa a ser = R$ 3.000 + R$ 6.000 = R$ 9.000. O custo total do departamento Beta passa a ser = R$ 4.000 + R$ 3.000 = R$ 7.000. Em seguida, rateamos os custos de Alfa e Beta para os produtos baseados na proporção de horas. Chinelo Azul = Alfa (60% de R$ 9.000 = R$ 5.400) + Beta (40% de R$ 7.000 = R$ 2.800) = R$ 8.200. Chinelo Amarelo = Alfa (40% de R$ 9.000 = R$ 3.600) + Beta (60% de R$ 7.000 = R$ 4.200) = R$ 7.800."
    },
    {
      "id": "q_custos_10",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "A empresa Aços Planos S/A produz dois produtos em um único departamento e utiliza o método de Custeio por Absorção para apuração do custo de produção e avaliação dos estoques. Para apuração do custo de produção do mês de dezembro de 2021, apurou-se: Produção de 1.500 unidades (A) e 3.000 unidades (B). Mão de obra direta: R$ 10,00/unid (A) e R$ 15,00/unid (B). Matéria-prima: R$ 20,00/unid (A) e R$ 25,00/unid (B). Depreciação das máquinas: R$ 40.000,00 (A) e R$ 60.000,00 (B). Embalagens: R$ 7.500,00 (A) e R$ 22.500,00 (B). Os custos indiretos de fabricação rateados foram: Aluguel da fábrica (R$ 3.000,00 para A; R$ 6.000,00 para B) e Energia elétrica (R$ 3.000,00 para A; R$ 9.000,00 para B). Considerando que não havia saldos iniciais e finais de produtos em elaboração no mês, os custos totais de produção dos produtos A e B foram, respectivamente:",
      "options": [
        "A) R$ 58.500,00; R$ 157.500,00",
        "B) R$ 98.500,00; R$ 217.500,00",
        "C) R$ 91.000,00; R$ 191.500,00",
        "D) R$ 95.500,00; R$ 208.500,00"
      ],
      "correctAnswerIndex": 1,
      "explanation": "A alternativa B está correta. Pelo método do Custeio por Absorção, apropriam-se ao custo de produção todos os custos inerentes ao processo, sejam diretos, indiretos, fixos ou variáveis. Produto A: MOD (1.500 x 10 = R$ 15.000) + MP (1.500 x 20 = R$ 30.000) + Depreciação (R$ 40.000) + Embalagens (R$ 7.500) + Aluguel (R$ 3.000) + Energia (R$ 3.000) = R$ 98.500,00. Produto B: MOD (3.000 x 15 = R$ 45.000) + MP (3.000 x 25 = R$ 75.000) + Depreciação (R$ 60.000) + Embalagens (R$ 22.500) + Aluguel (R$ 6.000) + Energia (R$ 9.000) = R$ 217.500,00."
    },
    {
      "id": "q_custos_11",
      "year": 2024,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Uma indústria fabrica um determinado produto cuja produção passa por dois departamentos até ser finalizada. Em junho de 2024 foram extraídos os seguintes dados dos controles internos dessa indústria:\nDepartamento 1:\n- Saldo inicial: 0\n- Unidades iniciadas: 100.000\n- Unidades finalizadas: 80.000\n- Matéria-prima consumida: R$ 120.000\n- Mão-de-obra direta: R$ 140.000 (120 horas)\n- Estágio de fabricação do processo: 60%\nDepartamento 2:\n- Saldo inicial: 0\n- Unidades recebidas: 80.000\n- Unidades finalizadas: 40.000\n- Matéria-prima consumida: R$ 80.000\n- Mão-de-obra direta: R$ 100.000 (180 horas)\n- Estágio de fabricação do processo: 10%\nOs Custos Indiretos de Fabricação (CIF) totalizaram R$ 500.000 e são apropriados aos departamentos com base na quantidade de horas de mão-de-obra direta. Considerando exclusivamente os dados acima e o conceito de equivalente de produção, o custo unitário da produção finalizada em junho de 2024 foi de:",
      "options": [
        "A) R$ 15,91.",
        "B) R$ 20,00.",
        "C) R$ 22,00.",
        "D) R$ 25,00."
      ],
      "correctAnswerIndex": 0,
      "explanation": "A alternativa A está correta. 1) Rateio do CIF: Total = 300h (120h Dep1 + 180h Dep2). Dep1 recebe (120/300)*500k = R$ 200.000. Dep2 recebe (180/300)*500k = R$ 300.000. 2) Custo no Dep1: 80.000 prontas + 20.000 em processo (60%) = 92.000 unid. equivalentes. Custos do Dep1 = 120k (MP) + 140k (MOD) + 200k (CIF) = R$ 460.000. Custo Unitário Dep1 = 460.000 / 92.000 = R$ 5,00. 3) Custo no Dep2: 40.000 prontas + 40.000 em processo (10%) = 44.000 unid. equivalentes de adição de custos. Custos adicionados no Dep2 = 80k (MP) + 100k (MOD) + 300k (CIF) = R$ 480.000. Custo Unitário de Adição = 480.000 / 44.000 = R$ 10,9090. 4) Custo Unitário Final: Custo recebido do Dep1 (R$ 5,00) + Custo adicionado no Dep2 (R$ 10,9090) = R$ 15,9090, arredondando para R$ 15,91."
    },
    {
      "id": "q_custos_12",
      "year": 2024,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "A empresa Montes Altos S.A., que planeja e controla seus custos utilizando o custo padrão, levantou as informações abaixo referentes ao mês de junho de 2024:\n- Matéria prima: Custo Padrão 20 kg a R$ 10,00/kg; Custo Real 19 kg a R$ 11,00/kg.\n- Mão de obra direta: Custo Padrão 2 h a R$ 20,00/h; Custo Real 3h a R$ 18,00/h.\n- Embalagem: Custo Padrão 10 folhas a R$ 1,00/folha; Custo Real 10 folhas a R$ 0,90/folha.\n- Custos indiretos: Padrão R$ 30.000,00; Real R$ 32.000,00.\n- Unidades produzidas: Padrão 15.000; Real 14.900.\nConsiderando apenas as informações apresentadas, a variação de preço unitária da matéria prima foi, em reais, de:",
      "options": [
        "A) R$ 19,00 desfavorável.",
        "B) R$ 19,00 favorável.",
        "C) R$ 20,00 desfavorável.",
        "D) R$ 20,00 favorável."
      ],
      "correctAnswerIndex": 0,
      "explanation": "A alternativa A está correta. A variação de preço, analisada sob a ótica unitária da composição do produto (focada exclusivamente no insumo, fixando a quantidade consumida para isolar o preço), é dada pela diferença do custo pago em relação ao padrão. Fórmula: (Preço Real - Preço Padrão) x Quantidade Real. Preço Real = R$ 11,00. Preço Padrão = R$ 10,00. Quantidade real utilizada por unidade produzida = 19 kg. Variação = (R$ 11,00 - R$ 10,00) * 19 kg = +R$ 19,00. O resultado positivo significa que a empresa gastou a mais do que o previsto (padrão) para o custo da matéria prima naquele produto, configurando uma variação desfavorável de R$ 19,00."
    },
    {
      "id": "q_custos_13",
      "year": 2024,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "A empresa Recife Contabilidade e Assessoria oferece dois tipos de serviços contábeis: Legalização de Empresas (LE) e Escrituração Contábil (EC). A empresa projeta volumes anuais de 10 projetos (LE) e 20 empresas (EC). Os custos diretos anuais são R$ 2.500 por projeto para LE e R$ 15.600 por empresa para EC. A empresa verificou que os custos indiretos totalizaram R$ 265.000 ao ano, referindo-se a: Captação de clientes (R$ 25.000); Análise documental (R$ 50.000); Elaboração de relatórios (R$ 190.000). Os direcionadores (proporção LE / EC) são: Captação (60% LE / 40% EC); Análise documental (25% LE / 75% EC); Relatórios (1% LE / 99% EC). Diante desses dados, o custo total anual do serviço Legalização de Empresa usando o Custeio Baseado em Atividades (ABC) é de:",
      "options": [
        "A) R$ 31.900.",
        "B) R$ 54.400.",
        "C) R$ 29.400.",
        "D) R$ 47.821."
      ],
      "correctAnswerIndex": 1,
      "explanation": "A alternativa B está correta. O método ABC exige que as despesas indiretas sejam alocadas usando direcionadores. Custos indiretos para LE: 1) Captação: 60% de R$ 25.000 = R$ 15.000. 2) Análise: 25% de R$ 50.000 = R$ 12.500. 3) Relatórios: 1% de R$ 190.000 = R$ 1.900. Total Indiretos LE = R$ 15.000 + R$ 12.500 + R$ 1.900 = R$ 29.400. Agora, calcula-se o custo direto total anual do serviço LE: 10 projetos x R$ 2.500/projeto = R$ 25.000. O Custo Total Anual (Diretos + Indiretos) de Legalização de Empresa = R$ 25.000 + R$ 29.400 = R$ 54.400."
    },
    {
      "id": "q_custos_14",
      "year": 2024,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Uma empresa comercial apresentou, no mês de abril, as seguintes movimentações em seu estoque: \n01.04 - Estoque Inicial: 200 unid. por R$ 10 a unid; \n08.04 - Compras: 210 unid. por R$ 12 a unid; \n10.04 - Devolução de compras do dia 08.04: 50 unid; \n12.04 - Vendas: 150 unid. por R$ 22 a unid; \n17.04 - Devolução de vendas da venda de 12.04: 30 unid; \n22.04 - Compras: 150 unid. por R$ 15 a unid.\nConsiderando que a empresa utiliza o método PEPS para controle de estoques e desconsiderando impostos, assinale a opção que contenha o Custo das Mercadorias Vendidas (CMV) para o período e o valor do estoque final em 30.04, respectivamente:",
      "options": [
        "A) R$ 1.500; R$ 3.770.",
        "B) R$ 1.200; R$ 4.970.",
        "C) R$ 1.500; R$ 4.970.",
        "D) R$ 1.200; R$ 3.770."
      ],
      "correctAnswerIndex": 1,
      "explanation": "A alternativa B está correta. Pelo método PEPS (Primeiro a Entrar, Primeiro a Sair), as saídas ocorrem pelos lotes mais antigos. O saldo após 10/04 é 200 un. a R$ 10 (Lote 1) e 160 un. a R$ 12 (Lote 2 = 210 - 50 devoluções). Em 12/04, há venda de 150 un. Como há 200 no Lote 1, retira-se tudo de lá: CMV Parcial = 150 x 10 = R$ 1.500. Ficam 50 un a R$ 10 e 160 un a R$ 12. Em 17/04, ocorre devolução de 30 un da venda. O CMV reverte, entrando novamente no Lote 1: Estorno CMV = 30 x 10 = R$ 300. CMV Líquido Mensal = 1.500 - 300 = R$ 1.200. O estoque do Lote 1 volta para 80 un a R$ 10. Em 22/04, compram-se 150 un a R$ 15 (Lote 3). O Estoque Final fica: 80 un a R$ 10 (R$ 800) + 160 un a R$ 12 (R$ 1.920) + 150 un a R$ 15 (R$ 2.250). Total = 800 + 1920 + 2250 = R$ 4.970."
    },
    {
      "id": "q_custos_15",
      "year": 2024,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Em 01/06/2024, uma joalheria adquiriu 40 anéis pelo valor unitário de R$ 800. O frete para a entrega e o seguro do transporte foram, respectivamente, de R$ 500 e R$ 1.600. Os valores foram pagos à vista pela joalheria. O custo do estoque no balanço patrimonial da joalheria, antes do início das vendas, é de:",
      "options": [
        "A) R$ 32.000.",
        "B) R$ 32.500.",
        "C) R$ 33.600.",
        "D) R$ 34.100."
      ],
      "correctAnswerIndex": 3,
      "explanation": "A alternativa D está correta. De acordo com a NBC TG 16 (R2) – Estoques, o custo de aquisição compreende o preço de compra, os impostos (exceto os recuperáveis) e todos os outros custos e despesas diretamente atribuíveis à aquisição, como transporte, frete, manuseio e seguros. Sendo assim, devem ser incorporados ao valor das mercadorias os gastos da operação: Custo da Mercadoria (40 anéis x R$ 800 = R$ 32.000) + Frete (R$ 500) + Seguro de Transporte (R$ 1.600) = R$ 34.100."
    },
    {
      "id": "q_custos_16",
      "year": 2023,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Determinada entidade empresária do ramo comercial apresentou, no mês de janeiro, as seguintes operações: 05/01 – Compra de 20 unidades de mercadorias, a prazo, a R$ 110,00 cada uma; 06/01 – Devolução de uma das unidades de mercadorias adquirida no dia anterior; 07/01 – Abatimento de R$ 5,00 por unidade sobre as 19 unidades das mercadorias restantes; 08/01 – Venda a prazo de 20 unidades de mercadorias pelo total de R$ 4.000,00; 09/01 – Recebimento em devolução de duas unidades da venda anterior; 10/01 – Abatimento concedido sobre as demais mercadorias vendidas no total de R$ 230,00. Sabendo que o estoque inicial era constituído de 5 unidades adquiridas a R$ 100,00 cada uma e que a empresa utiliza o método PEPS, assinale o valor do Custo da Mercadorias Vendidas no dia 08/01.",
      "options": [
        "A) R$ 1.865,00",
        "B) R$ 2.075,00",
        "C) R$ 2.590,00",
        "D) R$ 2.700,00"
      ],
      "correctAnswerIndex": 1,
      "explanation": "A alternativa B está correta. No método PEPS (Primeiro a Entrar, Primeiro a Sair), as saídas ocorrem pelos lotes mais antigos. O estoque inicial era de 5 unidades a R$ 100,00 (R$ 500,00). As compras líquidas do lote seguinte (após a devolução de 1 unidade e abatimento de R$ 5,00 na nota por unidade) resultaram em 19 unidades ao custo unitário de R$ 105,00 (110 - 5). Ao vender 20 unidades no dia 08/01, baixamos todo o lote inicial (5 un x R$ 100,00 = R$ 500,00) e retiramos o restante do novo lote (15 un x R$ 105,00 = R$ 1.575,00). O CMV total para essa venda é de R$ 500,00 + R$ 1.575,00 = R$ 2.075,00."
    },
    {
      "id": "q_custos_17",
      "year": 2023,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "A Cia. Alfa e Ômega é uma empresa comercial que trabalha com revenda de material esportivo. No mês de dezembro/2022, a entidade mantinha estocados 300 pares do tênis Future, com valor de custo de R$ 135,00 cada e valor realizável líquido de R$ 125,00 cada. No dia 15/12/2022, a empresa adquiriu mais 400 pares pelo valor total de R$ 54.000,00 (com ICMS incluso de 12%). No dia 28/12/2022, vendeu 550 pares pelo preço total de R$ 85.000,00. Com base no método PEPS, o valor em Estoque do tênis Future e o valor do Custo das Mercadorias Vendidas (CMV) em dezembro/2022 são, respectivamente:",
      "options": [
        "A) R$ 17.820,00 e R$ 66.270,00.",
        "B) R$ 17.820,00 e R$ 67.200,00.",
        "C) R$ 18.750,00 e R$ 72.750,00.",
        "D) R$ 20.250,00 e R$ 71.250,00."
      ],
      "correctAnswerIndex": 1,
      "explanation": "A alternativa B está correta. Segundo a NBC TG 16, os estoques são mensurados pelo menor valor entre o custo e o valor realizável líquido (VRL). Como o VRL (R$ 125,00) é menor que o custo (R$ 135,00), o estoque inicial (Lote 1) de 300 pares passa a valer R$ 37.500,00 (300 x R$ 125,00). A compra de 400 pares por R$ 54.000,00 tem ICMS recuperável de 12% (R$ 6.480,00), restando um custo líquido de R$ 47.520,00, ou R$ 118,80 por unidade (Lote 2). Ao vender 550 pares pelo PEPS, saem as 300 un do Lote 1 (R$ 37.500,00) e 250 un do Lote 2 (250 x R$ 118,80 = R$ 29.700,00), resultando em CMV de R$ 67.200,00. O estoque final compreende os 150 pares restantes a R$ 118,80, totalizando R$ 17.820,00."
    },
    {
      "id": "q_custos_18",
      "year": 2023,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Considerando os dados fornecidos na questão anterior (Cia. Alfa e Ômega), e utilizando o método de controle de estoques 'Média Ponderada Móvel (MPM)' ao invés do PEPS, é correto afirmar que, em 31/12/2022, o valor em Estoque do tênis Future e o valor do Custo das Mercadorias Vendidas (CMV) no mês de dezembro são, respectivamente:",
      "options": [
        "A) R$ 18.218,57 e R$ 66.801,43.",
        "B) R$ 18.861,43 e R$ 69.158,57.",
        "C) R$ 19.607,14 e R$ 71.892,86.",
        "D) R$ 20.250,00 e R$ 74.250,00."
      ],
      "correctAnswerIndex": 0,
      "explanation": "A alternativa A está correta. No método da Média Ponderada Móvel (MPM), o custo unitário é recalculado misturando os lotes. O estoque inicial ajustado a VRL soma R$ 37.500,00 (300 pares a R$ 125,00). O novo lote líquido de impostos custou R$ 47.520,00 (400 pares). O saldo total do estoque antes da venda vira R$ 85.020,00 para 700 pares. O novo Custo Médio Unitário será de R$ 85.020,00 / 700 = R$ 121,4571. Ao vender 550 pares, o CMV é 550 x R$ 121,4571 = R$ 66.801,43. O Estoque Final fica com as 150 unidades restantes (150 x R$ 121,4571 = R$ 18.218,57)."
    },
    {
      "id": "q_custos_19",
      "year": 2023,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Determinada empresa vende cinco diferentes cores de bicicleta. Cada cor tem a seguinte estrutura: Amarelo (PV=120; MP=50; MOD=34; Custo Ind. Variável=17; Horas máquina=6); Verde (PV=95; MP=44; MOD=25; CIV=12; Horas=6,5); Vermelho (PV=100; MP=52; MOD=25; CIV=12; Horas=6); Azul (PV=110; MP=55; MOD=30; CIV=15; Horas=3,5); Branco (PV=115; MP=48; MOD=38; CIV=14; Horas=4). Considerando que há demanda por todos os modelos e restrição de horas na máquina de pintura, informe, respectivamente, qual modelo mais contribui e qual modelo menos contribui para o lucro líquido da empresa.",
      "options": [
        "A) Amarelo e azul.",
        "B) Amarelo e verde.",
        "C) Verde e amarelo.",
        "D) Branco e vermelho."
      ],
      "correctAnswerIndex": 3,
      "explanation": "A alternativa D está correta. Para maximizar lucro com restrição de horas-máquina, calcula-se a Margem de Contribuição (MC) por hora de uso do equipamento (MC = Preço de Venda - Custos Variáveis). Amarelo: MC = 120 - 101 = R$ 19,00; por hora = 19/6 = R$ 3,16/h. Verde: MC = 95 - 81 = R$ 14,00; por hora = 14/6,5 = R$ 2,15/h. Vermelho: MC = 100 - 89 = R$ 11,00; por hora = 11/6 = R$ 1,83/h. Azul: MC = 110 - 100 = R$ 10,00; por hora = 10/3,5 = R$ 2,85/h. Branco: MC = 115 - 100 = R$ 15,00; por hora = 15/4 = R$ 3,75/h. Portanto, o produto Branco é o que mais contribui (maior MC/h) e o Vermelho é o que menos contribui (menor MC/h)."
    },
    {
      "id": "q_custos_20",
      "year": 2024,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Avalie se as divulgações relacionadas aos estoques de uma sociedade empresária devem incluir: I. valor de estoques reconhecido como despesa durante o período; II. valor de estoques escriturados pelo valor justo menos os custos de venda; III. valor total escriturado em estoques e o valor registrado em outras contas apropriadas para a entidade. De acordo com a NBC TG 16 (R2) – ESTOQUES, está correto o que se afirma em:",
      "options": [
        "A) I e II, somente.",
        "B) I e III, somente.",
        "C) II e III, somente.",
        "D) I, II e III."
      ],
      "correctAnswerIndex": 3,
      "explanation": "A alternativa D está correta. De acordo com o item 36 da NBC TG 16 (R2), as demonstrações contábeis devem evidenciar: as políticas contábeis para mensuração, o valor total escriturado em estoques e suas classificações (item III), o valor escriturado pelo valor justo menos custos de vender (item II) e, fundamentalmente, o valor dos estoques reconhecido como despesa durante o período - correspondente na maioria das vezes ao Custo dos Produtos ou Mercadorias Vendidas (item I). Portanto, todas as afirmativas são obrigatórias de divulgação."
    },
    {
      "id": "q_custos_21",
      "year": 2024,
      "exam": "1",
      "topic": "Contabilidade de Custos",
      "text": "A Sociedade Empresária A possui estoque de um mix de mercadorias para revenda e deseja mensurar as mercadorias da categoria B de acordo com a NBC TG 16 (R2) – ESTOQUES. Em termos unitários, o valor de custo das mercadorias dessa categoria é de R$ 20,00; o valor realizável líquido é de R$ 15,00 e o preço de venda é de R$ 30,00. Considerando a quantidade de 1.000 unidades, qual valor dessas mercadorias deve ser apresentado no balanço patrimonial?",
      "options": [
        "A) R$ 15,00.",
        "B) R$ 15.000,00.",
        "C) R$ 20.000,00.",
        "D) R$ 30.000,00."
      ],
      "correctAnswerIndex": 1,
      "explanation": "A alternativa B está correta. A NBC TG 16 (R2) – Estoques determina que os estoques devem ser mensurados pelo valor de custo ou pelo valor realizável líquido, dos dois o menor. Neste caso, o valor realizável líquido (R$ 15,00) é inferior ao custo (R$ 20,00). Portanto, cada unidade deve ser avaliada e escriturada por R$ 15,00. Multiplicando pelas 1.000 unidades disponíveis, temos o valor total de R$ 15.000,00 a ser apresentado no balanço patrimonial."
    },
    {
      "id": "q_custos_22",
      "year": 2023,
      "exam": "2",
      "topic": "Contabilidade Gerencial",
      "text": "Buscando acompanhar a sua trajetória econômica, determinada empresa utilizou o Economic Value Added (EVA®) para saber se havia adicionado valor aos acionistas em 2021 e 2022. Foram levantadas as informações:\n- Receita Operacional Líquida: 2021 (R$ 17.400.000); 2022 (R$ 22.500.000);\n- Custo das Mercadorias Vendidas: 2021 (R$ 12.000.000); 2022 (R$ 16.600.000);\n- Despesas Operacionais: 2021 (R$ 2.600.000); 2022 (R$ 2.800.000);\n- Capital total investido: 2021 (R$ 13.600.000); 2022 (R$ 16.000.000);\n- Custo Médio Ponderado de Capital (CMPC): 2021 (10,45%); 2022 (13,95%);\n- A empresa utiliza a alíquota de 34% para tributos sobre o lucro.\nAssinale a alternativa que evidencia o correto valor do EVA® em 2021 e 2022, respectivamente.",
      "options": [
        "A) R$ 369.000,00 e R$ 16.000,00.",
        "B) R$ 380.600,00 e -R$ 73.800,00.",
        "C) R$ 426.800,00 e -R$ 186.000,00.",
        "D) R$ 450.600,00 e -R$ 243.800,00."
      ],
      "correctAnswerIndex": 2,
      "explanation": "A alternativa C está correta. O EVA é calculado subtraindo o custo de oportunidade do capital investido do Lucro Operacional Líquido após Impostos (NOPAT). Em 2021: Lucro Operacional = R$ 17,4M - R$ 12M - R$ 2,6M = R$ 2.800.000. NOPAT (após 34% de impostos) = 2.800.000 * 0,66 = R$ 1.848.000. Custo de Capital = 13.600.000 * 10,45% = 1.421.200. EVA 2021 = 1.848.000 - 1.421.200 = R$ 426.800. Em 2022: Lucro Operacional = R$ 22,5M - R$ 16,6M - R$ 2,8M = R$ 3.100.000. NOPAT = 3.100.000 * 0,66 = R$ 2.046.000. Custo de Capital = 16.000.000 * 13,95% = 2.232.000. EVA 2022 = 2.046.000 - 2.232.000 = -R$ 186.000."
    },
    {
      "id": "q_custos_23",
      "year": 2023,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Uma empresa realizou as seguintes transações com a mercadoria A em junho de 2023:\n- 06/06: compra de 100 unidades por R$ 6.000;\n- 14/06: compra de 200 unidades por R$ 10.800;\n- 16/06: compra de 400 unidades por R$ 19.600. No mesmo dia, após essa compra, vendeu à vista 50 unidades por R$ 4.000;\n- 22/06: compra de 100 unidades por R$ 4.000;\n- 27/06: venda a prazo de 500 unidades por R$ 45.000, com reconhecimento de 10% de PECLD (para pagamento no ano seguinte).\nA empresa utiliza o custo médio ponderado. Assinale os lançamentos contábeis para o reconhecimento da venda ocorrida em 27/06/2023 (desconsidere tributos).",
      "options": [
        "A) D-Contas a Receber (ANC) 45.000 / C-Receita 45.000 | D-CMV 25.200 / C-Estoques (AC) 25.200 | D-Desp. PECLD 4.500 / C-PECLD (PNC) 4.500",
        "B) D-Contas a Receber (ANC) 45.000 / C-Receita 45.000 | D-CMV 25.375 / C-Estoques (ANC) 25.375 | D-Desp. PECLD 4.500 / C-PECLD (AC) 4.500",
        "C) D-Contas a Receber (AC) 40.500 / C-Receita 40.500 | D-CMV 25.200 / C-Estoques (AC) 25.200 | D-Desp. PECLD 4.500 / C-PECLD (ANC) 4.500",
        "D) D-Contas a Receber (AC) 45.000 / C-Receita 45.000 | D-CMV 25.200 / C-Estoques (AC) 25.200 | D-Desp. PECLD 4.500 / C-PECLD (AC) 4.500"
      ],
      "correctAnswerIndex": 3,
      "explanation": "A alternativa D está correta. Calculando o Custo Médio Ponderado Móvel: (1) 06/06: 100u a R$ 60. (2) 14/06: +200u (R$ 10.800) = 300u a R$ 16.800 (Custo Médio = 56). (3) 16/06: +400u (R$ 19.600) = 700u a R$ 36.400 (Custo Médio = 52). (4) Venda 16/06 de 50u = sobram 650u avaliadas a R$ 33.800 (Custo Médio mantido = 52). (5) 22/06: +100u (R$ 4.000) = 750u a R$ 37.800 (Novo Custo Médio = R$ 50,40). (6) Venda de 500u em 27/06: CMV = 500 * 50,40 = R$ 25.200. A receita é lançada por R$ 45.000 em Contas a Receber (Ativo Circulante, pois o recebimento ocorre em janeiro, que está dentro do ciclo operacional/exercício seguinte). A PECLD de 10% (R$ 4.500) é lançada como despesa contra a conta redutora no Ativo Circulante."
    },
    {
      "id": "q_custos_24",
      "year": 2023,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "A empresa Potiffar Ltda. atua no ramo de revenda de celulares para consumidores finais. No dia 10/08/2022, a empresa adquiriu dez celulares da marca Xonglong, sendo o valor total da nota fiscal de entrada de R$ 21.120,00, pagando 50% à vista e 50% a prazo (dois meses). Na operação incidem IPI à alíquota de 10% (com valor destacado na NF) e ICMS de 18%. Considerando a NBC TG 16 (R2) – Estoques, a escrituração contábil da operação no Livro Diário será:",
      "options": [
        "A) D – Mercadorias R$ 17.664,00; D – ICMS a recuperar R$ 3.456,00; C – Bancos R$ 10.560,00; C – Fornecedores R$ 10.560,00.",
        "B) D – Mercadorias R$ 15.774,00; D – ICMS a recuperar R$ 3.456,00; D – IPI a recuperar R$ 1.920,00; C – Bancos R$ 10.560,00; C – Fornecedores R$ 10.560,00.",
        "C) D – Mercadorias R$ 17.318,40; D – ICMS a recuperar R$ 3.801,60; C – Bancos R$ 10.560,00; C – Fornecedores R$ 10.560,00.",
        "D) D – Mercadorias R$ 15.398,40; D – ICMS a recuperar R$ 3.801,60; D – IPI a recuperar R$ 1.920,00; C – Bancos R$ 10.560,00; C – Fornecedores R$ 10.560,00."
      ],
      "correctAnswerIndex": 0,
      "explanation": "A alternativa A está correta. Como a Potiffar Ltda. é uma empresa de revenda (comércio), o IPI não é um imposto recuperável e, portanto, deve integrar o custo de aquisição dos estoques. O valor total da NF (R$ 21.120,00) inclui o IPI de 10%. Logo, o valor dos produtos é R$ 21.120 / 1,10 = R$ 19.200,00. O IPI corresponde a R$ 1.920,00. O ICMS de 18%, que é recuperável, incide sobre o valor dos produtos (R$ 19.200 * 18% = R$ 3.456,00). O custo final a ser ativado no estoque será o valor total da NF subtraindo-se apenas o imposto recuperável (ICMS): R$ 21.120,00 - R$ 3.456,00 = R$ 17.664,00. O crédito da obrigação divide-se em 50% Bancos e 50% Fornecedores (R$ 10.560,00 cada)."
    },
    {
      "id": "q_custos_25",
      "year": 2023,
      "exam": "2",
      "topic": "Contabilidade de Custos",
      "text": "Uma empresa apresentou as seguintes informações de suas demonstrações contábeis (findas em 31/12/2021):\n- Caixa e equivalentes: R$ 20.000,00\n- Ativo circulante: Equivalente a 60% do capital de terceiros\n- Passivo circulante: R$ 200.000,00\n- Passivo não circulante: R$ 300.000,00\n- Lucro Bruto: R$ 2.000.000,00\n- Custo das Mercadorias Vendidas (CMV): R$ 6.000.000,00\n- Índice de liquidez seca: 1,20\nConsiderando exclusivamente essas informações e assumindo o ano com 360 dias, o saldo dos estoques finais e o prazo médio de renovação dos estoques (considerando para o cálculo o saldo final em vez do saldo médio) são, respectivamente:",
      "options": [
        "A) R$ 60.000,00; 3,6 dias.",
        "B) R$ 200.000,00; 12 dias.",
        "C) R$ 240.000,00; 14,4 dias.",
        "D) R$ 360.000,00; 21,6 dias."
      ],
      "correctAnswerIndex": 0,
      "explanation": "A alternativa A está correta. Primeiro, determinamos o Capital de Terceiros da entidade: Passivo Circulante (R$ 200.000) + Passivo Não Circulante (R$ 300.000) = R$ 500.000. O Ativo Circulante corresponde a 60% desse valor, ou seja, R$ 300.000. A Liquidez Seca é calculada pela fórmula (Ativo Circulante - Estoques) / Passivo Circulante. Assim: 1,20 = (300.000 - Estoques) / 200.000, o que resulta em 240.000 = 300.000 - Estoques. Logo, o Estoque é de R$ 60.000. O Prazo Médio de Renovação dos Estoques (PMRE) é calculado por (Estoque / CMV) * 360 = (60.000 / 6.000.000) * 360 = 0,01 * 360 = 3,6 dias."
    },
    {
    "id": "q_geral_01",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Uma sociedade empresária apresenta saldo de R$ 80.000 na conta “Despesas antecipadas”. Nas Demonstrações contábeis, essa conta é apresentada como",
    "options": [
      "A) ativo, no balanço patrimonial.",
      "B) passivo, no balanço patrimonial.",
      "C) outras despesas, na demonstração do resultado do exercício.",
      "D) despesas operacionais, na demonstração do resultado do exercício."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. A conta 'Despesas Antecipadas' (como prêmios de seguros a apropriar ou aluguéis pagos antecipadamente) representa pagamentos já realizados cujo benefício ou serviço será usufruído pela entidade em períodos futuros. Pelo Princípio da Competência, trata-se de um direito (ativo), e não de uma despesa imediata. O valor só será transferido para o resultado (como despesa) à medida que o tempo passar ou o serviço for efetivamente prestado."
  },
  {
    "id": "q_geral_02",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Considere os seguintes elementos das demonstrações contábeis: I. Ativo. II. Despesa. III. Receita. IV. Passivo. V. Patrimônio Líquido. Desses elementos os que apresentam natureza devedora são:",
    "options": [
      "A) I e II, apenas.",
      "B) I e III, apenas.",
      "C) II e IV, apenas.",
      "D) I, III e V, apenas."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. Na mecânica das partidas dobradas, as contas possuem naturezas específicas que definem como seus saldos aumentam ou diminuem. As contas de Ativo (Bens e Direitos) e as contas de Despesa possuem natureza devedora, ou seja, aumentam a débito e diminuem a crédito. Por outro lado, as contas de Passivo (Obrigações), Patrimônio Líquido e Receita possuem natureza credora (aumentam a crédito e diminuem a débito)."
  },
  {
    "id": "q_geral_03",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "De acordo com a NBC TG 02 (R3) – EFEITOS DAS MUDANÇAS NAS TAXAS DE CÂMBIO E CONVERSÃO DE DEMONSTRAÇÕES CONTÁBEIS, os elementos do balanço patrimonial podem ser classificados como monetários e não monetários. Assinale a opção que indica um ativo classificado como ativo não monetário em uma papelaria.",
    "options": [
      "A) Estoques.",
      "B) Contas a receber.",
      "C) Aplicações financeiras.",
      "D) Adiantamento de clientes."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. A característica essencial do item não monetário é a ausência do direito a receber (ou da obrigação de entregar) um número fixo ou determinável de unidades de moeda. Estoques são exemplos clássicos de ativos não monetários, pois o seu valor financeiro não é fixo; depende do preço de mercado ou de venda. Já as contas a receber, adiantamentos em dinheiro e aplicações financeiras representam direitos de receber unidades de moeda pré-fixadas, sendo, portanto, ativos monetários."
  },
  {
    "id": "q_geral_04",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Conforme a Lei no 6.404/76, no Balanço Patrimonial, as contas do ativo são apresentadas de acordo com a ordem decrescente de grau de",
    "options": [
      "A) liquidez.",
      "B) relevância.",
      "C) objetividade.",
      "D) valor monetário."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. O art. 178 da Lei nº 6.404/76 estabelece explicitamente que, no Ativo, as contas devem ser dispostas em ordem decrescente de grau de liquidez dos elementos nelas registrados. A liquidez é a velocidade ou facilidade com que um bem ou direito pode ser convertido em dinheiro. É por isso que o Caixa e os Bancos encabeçam o Ativo Circulante, enquanto itens de conversão lenta ou nula (como Imobilizado e Intangível) ficam no final do Ativo Não Circulante."
  },
  {
    "id": "q_geral_05",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Uma sociedade empresária apresenta a seus usuários externos as informações sobre a base de preparação das demonstrações financeiras e das práticas contábeis específicas selecionadas e aplicadas para negócios e eventos significativos. Conforme a Lei nº 6.404/76, essa informação deve ser incluída",
    "options": [
      "A) nas Notas Explicativas.",
      "B) no Relatório do Auditor.",
      "C) no Relatório da Administração.",
      "D) na Carta de Responsabilidade da Administração."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. De acordo com o parágrafo 4º do artigo 176 da Lei das Sociedades por Ações (Lei nº 6.404/76) e a NBC TG 26, as demonstrações financeiras devem ser complementadas por Notas Explicativas. Uma das finalidades principais das notas explicativas é apresentar evidências sobre a base de preparação das demonstrações contábeis e sobre as políticas contábeis específicas selecionadas, assegurando maior transparência e compreensão aos usuários da informação."
  },
    {
    "id": "q_geral_06",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Conforme a NBC TG 04 (R4) – ATIVO INTANGÍVEL, não são exemplos de gastos a serem reconhecidos como despesa aqueles incorridos com",
    "options": [
      "A) atividades pré-operacionais destinadas a constituir a empresa.",
      "B) treinamento do pessoal próprio.",
      "C) publicidade e atividades promocionais.",
      "D) o desenvolvimento de ativos intangíveis gerados internamente."
    ],
    "correctAnswerIndex": 3,
    "explanation": "A alternativa D está correta. De acordo com a NBC TG 04, os gastos com atividades de pesquisa, bem como os gastos pré-operacionais, com treinamento e publicidade devem ser reconhecidos como despesa no momento em que são incorridos. Por outro lado, os gastos com o desenvolvimento de ativos intangíveis gerados internamente podem ser capitalizados (reconhecidos como ativo) se a entidade puder demonstrar a viabilidade técnica e financeira, a intenção de concluir e usar ou vender o ativo, entre outros critérios exigidos pela norma."
  },
  {
    "id": "q_geral_07",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "A Sociedade A possui 65% de ações com direito a voto sobre a Sociedade B, cujo Patrimônio Líquido equivale a R$ 2.000.000. Com essa participação a Sociedade A exerce o controle da sociedade B. Durante o exercício de 2023, a Sociedade “B” apresentou um lucro de R$ 200.000. Diante dos dados apresentados, e de acordo com a NBC TG 18 (R3) – INVESTIMENTO EM COLIGADA, em Controlada e em Empreendimento Controlado em Conjunto, a Sociedade A efetuará, em suas demonstrações contábeis individuais, um registro de",
    "options": [
      "A) débito em Caixa e crédito em Investimentos na Sociedade B no valor de R$ 130.000.",
      "B) débito em Investimentos na Sociedade B e crédito em Receita de equivalência patrimonial no valor de R$ 200.000.",
      "C) débito em Receita de equivalência patrimonial e crédito em Investimentos na Sociedade B no valor de R$ 200.000.",
      "D) débito em Investimentos na Sociedade B e crédito em Receita de equivalência patrimonial no valor de R$ 130.000."
    ],
    "correctAnswerIndex": 3,
    "explanation": "A alternativa D está correta. Pelo método da equivalência patrimonial, a participação do investidor no lucro da investida deve ser reconhecida no resultado do investidor de forma proporcional. Como a Sociedade A possui 65% de participação, ela reconhecerá 65% do lucro de R$ 200.000,00 apurado pela controlada, o que equivale a R$ 130.000,00. O lançamento reflete o aumento no valor do investimento (débito em Investimentos na Sociedade B) em contrapartida a uma receita reconhecida no período (crédito em Receita de equivalência patrimonial)."
  },
  {
    "id": "q_geral_08",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Em 01/07/2021, uma loja de roupas adquiriu uma máquina de costura por R$ 840. Na data, estimou que iria usar a máquina durante 4 anos e vendê-la pelo equivalente à vista de R$ 200 após esse período. Em 01/01/2023, a loja constatou que poderia utilizar a máquina por mais 3 anos, a partir dessa data, mas seu valor residual seria zero. Assinale a opção que indica o valor contábil da máquina de costura em 31/12/2023, conforme a NBC TG 27 – Ativo Imobilizado.",
    "options": [
      "A) R$ 400.",
      "B) R$ 440.",
      "C) R$ 320.",
      "D) R$ 210."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. Passo 1) Depreciação até a mudança de estimativa: de 01/07/2021 a 01/01/2023 (1,5 anos), a máquina deprecia com base no valor depreciável inicial (Custo 840 - Residual 200 = R$ 640). A depreciação anual era 640 / 4 = R$ 160. Em 1,5 anos, acumulou R$ 240. O Valor Contábil em 01/01/2023 ficou em R$ 600 (840 - 240). Passo 2) Nova depreciação a partir da mudança: o novo valor residual é R$ 0 e a nova vida útil restante é de 3 anos. O novo valor depreciável passa a ser R$ 600 - 0 = R$ 600. A nova cota anual de depreciação será R$ 600 / 3 anos = R$ 200 por ano. Passo 3) Valor Contábil em 31/12/2023: Exatamente 1 ano se passou com a nova estimativa. Retira-se a cota anual do saldo (600 - 200 = R$ 400)."
  },
  {
    "id": "q_geral_09",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Em 01/01/2022, uma fábrica de cosméticos adquiriu, por R$ 180.000, um terreno para a construção de um estacionamento para seus empregados. Em 31/12/2022, a fábrica realizou o teste de recuperabilidade desse terreno e constatou que seu valor em uso era de R$ 170.000, enquanto o seu valor justo era de R$ 190.000. Para vender o terreno, a fábrica deveria incorrer em despesas legais de alienação no valor de R$ 15.000. Assinale o valor do terreno no balanço patrimonial da fábrica após o teste de recuperabilidade, conforme a NBC TG 01 – REDUÇÃO AO VALOR RECUPERÁVEL DE ATIVOS.",
    "options": [
      "A) R$ 170.000.",
      "B) R$ 175.000.",
      "C) R$ 180.000.",
      "D) R$ 190.000."
    ],
    "correctAnswerIndex": 1,
    "explanation": "A alternativa B está correta. A NBC TG 01 (R4) estabelece que o Valor Recuperável é o maior montante entre o valor justo líquido de despesas de venda e o seu valor em uso. O valor justo líquido das despesas de venda é de R$ 175.000 (R$ 190.000 - R$ 15.000). O valor em uso é R$ 170.000. Como o maior entre os dois é R$ 175.000, este será o Valor Recuperável. Como o valor contábil do terreno era de R$ 180.000 (lembrando que terrenos não sofrem depreciação), a entidade precisará reconhecer uma perda por desvalorização (impairment) de R$ 5.000, e o terreno passará a ser apresentado no Balanço Patrimonial pelo seu novo limite recuperável de R$ 175.000."
  },
  {
    "id": "q_geral_10",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Em dezembro de 2023, uma empresa de consultoria comprou, à vista, aparelhos de ar condicionado, para o seu escritório, por R$ 6.000. Na data, pagou o frete no valor de R$ 200 e a instalação no valor de R$ 2.000. Os caixas consumidos, reconhecidos na Demonstração dos Fluxos de Caixa da empresa, elaborada pelo método direto, pelas atividades operacional e de investimento, de acordo com a NBCTG 03 (R3) – DEMONSTRAÇÕES DOS FLUXOS DE CAIXA, ATIVIDADES DE INVESTIMENTOS, são, respectivamente:",
    "options": [
      "A) zero e R$ 8.200.",
      "B) R$ 200 e R$ 8.000.",
      "C) R$ 2.000 e R$ 6.200.",
      "D) R$ 2.200 e R$ 6.000."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. A NBC TG 27 estipula que todos os gastos diretamente atribuíveis necessários para colocar um ativo imobilizado em condições de funcionamento (neste caso, o frete de R$ 200 e a instalação de R$ 2.000) devem ser ativados e somados ao custo de aquisição do ativo (R$ 6.000). Sendo assim, o total imobilizado foi de R$ 8.200. Pela NBC TG 03 (DFC), os pagamentos em caixa para aquisição de ativo imobilizado são classificados inteiramente como fluxos de saída das 'Atividades de Investimento'. Não houve consumo na 'Atividade Operacional'."
  },
    {
    "id": "q_geral_11",
    "year": 2024,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Um investidor está analisando as demonstrações contábeis de uma sociedade empresária. O investidor tem disponível, para a sua análise, as demonstrações referentes a 31/12/2023, mas não as dos exercícios anteriores. Nesse caso, o investidor não poderá verificar a seguinte característica qualitativa:",
    "options": [
      "A) relevância.",
      "B) tempestividade.",
      "C) comparabilidade.",
      "D) compreensibilidade."
    ],
    "correctAnswerIndex": 2,
    "explanation": "A alternativa C está correta. De acordo com a Estrutura Conceitual da Contabilidade (NBC TG Estrutura Conceitual), a comparabilidade é a característica qualitativa que permite aos usuários identificar e compreender similaridades e diferenças entre os itens. Ao contrário de outras características, a comparabilidade exige, no mínimo, dois itens ou períodos. Sem as demonstrações dos exercícios anteriores, o investidor não tem como comparar a evolução financeira e de desempenho da entidade ao longo do tempo."
  },
  {
    "id": "q_geral_12",
    "year": 2024,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Leia o fragmento a seguir: 'Passivo é a obrigação _____ da entidade de transferir um recurso econômico como resultado de eventos _____.' Assinale a opção cujos itens completam corretamente as lacunas do fragmento acima.",
    "options": [
      "A) futura / presente",
      "B) futura / passados",
      "C) presente / futuros",
      "D) presente / passados"
    ],
    "correctAnswerIndex": 3,
    "explanation": "A alternativa D está correta. De acordo com a NBC TG Estrutura Conceitual para Relatório Financeiro, Passivo é definido exatamente como uma 'obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados'. Ou seja, a obrigação já existe na data do balanço (presente) e foi gerada por um fato contábil que já ocorreu (passado)."
  },
  {
    "id": "q_geral_13",
    "year": 2024,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Em janeiro de 2024, a despesa relacionada a salários de uma sociedade empresária era de R$ 500.000. Desse valor, R$ 120.000 representava imposto de renda retido na fonte. Assinale a opção que indica o lançamento contábil realizado em 31/01/2024 para reconhecer os efeitos decorrentes do fato, considerando que os salários da entidade são pagos no 5º dia útil do mês seguinte ao do fato gerador.",
    "options": [
      "A) D - Despesa de salários R$ 380.000 / D - Despesa de IR R$ 120.000 / C - salários a pagar R$ 500.000",
      "B) D - Despesa de salários R$ 380.000 / D - Despesa de IR R$ 120.000 / C - IR na fonte a recolher R$ 120.000 / C - salários a pagar R$ 380.000",
      "C) D - Despesa de salários R$ 500.000 / C - IR na fonte a recolher R$ 120.000 / C - salários a pagar R$ 380.000",
      "D) D - Despesa de salários R$ 500.000 / C - salários a pagar R$ 500.000"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A alternativa C está correta. Pelo princípio da competência, o custo total incorrido pela empresa com os funcionários (despesa) é o valor bruto de R$ 500.000,00, devendo ser debitado em sua totalidade no resultado. O Imposto de Renda Retido na Fonte (IRRF) é uma obrigação do funcionário, que a empresa apenas retém para repassar ao Fisco; portanto, não é uma 'Despesa de IR' da empresa, e sim uma obrigação a recolher (crédito de R$ 120.000 no passivo). O saldo remanescente, que será efetivamente pago aos funcionários no mês seguinte, figura como 'Salários a Pagar' (crédito de R$ 380.000 no passivo)."
  },
  {
    "id": "q_geral_14",
    "year": 2024,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Assinale a opção que indica uma conta do passivo de uma entidade que não deve ser classificada como passivo circulante de acordo com a NBC TG 26 (R5) – APRESENTAÇÃO DAS DEMONSTRAÇÕES CONTÁBEIS.",
    "options": [
      "A) Imposto de renda diferido.",
      "B) Empréstimo contraído de diretor.",
      "C) Receita recebida antecipadamente.",
      "D) Adiantamento recebido de sociedade controlada."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. De acordo com o item 56 da NBC TG 26 (R5), quando a entidade apresenta ativos circulantes e não circulantes, e passivos circulantes e não circulantes como grupos de contas separados em seu balanço patrimonial, ela 'não deve classificar ativos ou passivos fiscais diferidos (imposto de renda diferido) como ativos ou passivos circulantes'. Eles devem ser obrigatoriamente classificados no realizável a longo prazo (ativo) ou não circulante (passivo)."
  },
  {
    "id": "q_geral_15",
    "year": 2024,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Um hospital localizado no Centro da cidade adquiriu um terreno ao lado de seu prédio para a construção de um estacionamento para ser utilizado, exclusivamente, pelos pacientes, de modo a oferecer melhor atendimento. No Balanço Patrimonial do hospital, o terreno deve ser classificado como",
    "options": [
      "A) Ativo Imobilizado.",
      "B) Ativo Realizável a Longo Prazo.",
      "C) Propriedade para investimento.",
      "D) Ativo não circulante mantido para a venda."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. Segundo a NBC TG 27 (R4) - Ativo Imobilizado, este grupo compreende os bens tangíveis mantidos para uso na produção ou no fornecimento de serviços, aluguel ou fins administrativos, com expectativa de uso por mais de um período. Como o terreno será destinado a um estacionamento para pacientes, ele fará parte direta da atividade operacional e da infraestrutura de atendimento do hospital, devendo ser registrado no Ativo Imobilizado. Não é Propriedade para Investimento pois não tem como fim gerar aluguéis ou valorização de capital de forma independente das operações diárias da entidade."
  },
    {
    "id": "q_geral_16",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "As demonstrações contábeis são normalmente elaboradas com base na suposição de que a entidade que reporta está em continuidade operacional. Desse modo, presume-se que a entidade não tem a intenção e nem a necessidade de",
    "options": [
      "A) tornar-se internacional.",
      "B) modificar a sua atividade-fim.",
      "C) entrar em liquidação ou deixar de negociar.",
      "D) expandir os seus negócios para outras localidades."
    ],
    "correctAnswerIndex": 2,
    "explanation": "A alternativa C está correta. A continuidade operacional é um dos pressupostos básicos da contabilidade previstos na NBC TG Estrutura Conceitual. Segundo esse princípio, as demonstrações financeiras são preparadas partindo da premissa de que a entidade continuará operando no futuro previsível, sem a intenção ou a necessidade de entrar em liquidação, encerrar materialmente suas operações ou deixar de negociar."
  },
  {
    "id": "q_geral_17",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Conforme a NBC TG – ESTRUTURA CONCEITUAL, uma Receita reflete aumento nos ativos, ou redução nos passivos, que resultam em aumentos no patrimônio líquido, exceto aqueles referentes a contribuições de detentores de direitos sobre o patrimônio. Avalie se são reconhecidos como Receita, nesse contexto, os seguintes itens:\nI. Ganho de aplicação financeira.\nII. Transferência de estoques a clientes.\nIII. Ganho na venda de imobilizado.\nIV. Entrada de recursos pela emissão/venda de debêntures.\nV. Entrada de recursos pela integralização do capital social.\nVI. Ganho na venda de ações em tesouraria.\nSão considerados receitas os itens",
    "options": [
      "A) IV, V e VI.",
      "B) II, III e VI.",
      "C) I, III e IV.",
      "D) I, II e III."
    ],
    "correctAnswerIndex": 3,
    "explanation": "A alternativa D está correta. Os itens I, II e III representam receitas (ganho de aplicação financeira é receita financeira; venda de estoques é receita operacional; e ganho na venda de imobilizado é outras receitas). Por outro lado, a emissão de debêntures (IV) representa a assunção de um passivo. A integralização de capital (V) e a venda de ações em tesouraria (VI) são transações de capital diretamente com os sócios, que aumentam o Patrimônio Líquido, mas não transitam pelo resultado e, portanto, não são consideradas receitas."
  },
  {
    "id": "q_geral_18",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "O conceito de Capital é adotado pela maioria das entidades na elaboração das Demonstrações Contábeis. A seleção do conceito apropriado de Capital pela entidade deve ser baseada nas necessidades dos seus usuários, principalmente, os preocupados com a manutenção de capital nominal investido ou com o poder de compra do capital investido. A manutenção do Capital em que o lucro é auferido somente se o montante dos ativos líquidos no final do período exceder o montante dos ativos líquidos no início do período, após excluir quaisquer distribuições para, e contribuições de, sócios durante o período, é a Manutenção do",
    "options": [
      "A) Capital Físico.",
      "B) Capital Financeiro.",
      "C) Capital Social.",
      "D) Capital Integralizado."
    ],
    "correctAnswerIndex": 1,
    "explanation": "A alternativa B está correta. De acordo com a NBC TG Estrutura Conceitual, no conceito de manutenção do capital financeiro, o lucro só é auferido quando o montante financeiro (em dinheiro ou poder aquisitivo) dos ativos líquidos no final do período é maior do que no início, excluídas as transações com os sócios. Já a manutenção do capital físico se baseia na capacidade produtiva da entidade (ex: unidades de produção diária)."
  },
  {
    "id": "q_geral_19",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "No ano de 2023, a Sociedade Empresária XXX foi autuada por um órgão fiscal que alegava o não recolhimento de determinado imposto no valor de R$ 7.000.000. Com base na análise de seu departamento jurídico, a Sociedade Empresária constituiu uma provisão no valor de R$ 5.000.000 nas demonstrações de 2023 e impetrou recurso administrativo. Em 15/03/2024, o recurso foi julgado e o órgão fiscal determinou que a empresa recolhesse a quantia de R$ 6.000.000. A empresa optou por não recorrer. A elaboração das demonstrações contábeis foi finalizada em 28/02/2024 e a emissão autorizada em 25/03/2024. Instado a decidir se a Sociedade Empresária XXX deve ajustar as Demonstrações Contábeis de 2023 e por qual valor, você declara que a entidade",
    "options": [
      "A) deve ajustar as Demonstrações Contábeis de 2023, reduzindo o lucro do período e aumentando o passivo em R$ 1.000.000.",
      "B) deve ajustar as Demonstrações Contábeis de 2023, reduzindo o lucro do período e aumentando o passivo em R$ 2.000.000.",
      "C) não deve ajustar as Demonstrações Contábeis de 2023, sendo a determinação do órgão fiscal ocorrida depois de 31/12/2023.",
      "D) não deve ajustar as Demonstrações Contábeis de 2023, sendo a determinação do órgão fiscal ocorrida depois da data de finalização das Demonstrações Contábeis."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. O CPC 24 (Eventos Subsequentes) define que os eventos ocorridos entre a data do balanço e a data de autorização da emissão das demonstrações que confirmam condições que já existiam (o litígio fiscal) exigem ajuste. A decisão ocorreu em 15/03/2024, antes da autorização (25/03/2024). Como a provisão era de R$ 5.000.000 e a condenação definitiva foi de R$ 6.000.000, o ajuste necessário é a diferença (R$ 1.000.000), que aumenta o passivo e reduz o lucro como despesa do período."
  },
  {
    "id": "q_geral_20",
    "year": 2024,
    "exam": "1",
    "topic": "Contabilidade Geral",
    "text": "Em abril de 2024, uma empresa de consultoria adquiriu 10 cadeiras para seus funcionários por R$ 400 cada. Metade do valor foi pago à vista e o restante tem pagamento previsto para junho do mesmo ano. No momento da compra, observam-se as seguintes modificações nos saldos de seus elementos patrimoniais:",
    "options": [
      "A) aumento de R$ 2.000 no ativo e no passivo.",
      "B) aumento de R$ 4.000 no ativo e no passivo.",
      "C) aumento de R$ 4.000 no ativo e no patrimônio líquido.",
      "D) diminuição de R$ 2.000 no ativo, aumento de R$ 2.000 no passivo e diminuição de R$ 4.000 no patrimônio líquido."
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. A aquisição das 10 cadeiras gera um ingresso de R$ 4.000,00 no Ativo (conta Móveis e Utensílios/Imobilizado). No entanto, o pagamento de metade à vista gera uma saída de R$ 2.000,00 da conta Caixa/Bancos (reduzindo o ativo). O impacto líquido no Ativo é um aumento de R$ 2.000,00 (4.000 entra - 2.000 sai). A metade parcelada gera uma obrigação a pagar (Passivo), aumentando as exigibilidades da empresa em R$ 2.000,00. O Patrimônio Líquido não sofre alteração inicial neste fato permutativo."
  },
    {
    "id": "q_geral_21",
    "year": 2023,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "No dia 1º de junho de 2023, determinada empresa adquiriu um veículo (imobilizado não qualificável) para fins administrativos. O preço de tabela do veículo (para pagamento à vista) era R$ 100.000,00 e ele foi adquirido na seguinte condição de pagamento oferecida pela própria concessionária: entrada de R$ 60.000,00, em dinheiro, e o restante financiado em seis prestações mensais, iguais e consecutivas, de R$ 7.751,54 cada (com juros embutidos), devendo a primeira prestação ser quitada três meses após o pagamento da entrada. Considerando as Normas Brasileiras de Contabilidade NBC TG 27 (R4) – Ativo imobilizado e NBC TG 12 – Ajuste a valor presente, assinale a alternativa que evidencia corretamente apenas os lançamentos para o reconhecimento inicial da transação de compra do veículo (desconsidere tributos).",
    "options": [
      "A) DÉBITO Veículos (Imobilizado) R$ 100.000,00 | DÉBITO Encargos Financeiros a Transcorrer (Passivo Circulante) R$ 6.509,24 | CRÉDITO Caixa e Equivalentes de Caixa R$ 60.000,00 | CRÉDITO Financiamentos a Pagar (Passivo Circulante) R$ 46.509,24",
      "B) DÉBITO Veículos (Imobilizado) R$ 106.509,24 | CRÉDITO Caixa e Equivalentes de Caixa R$ 60.000,00 | CRÉDITO Financiamentos a Pagar (Passivo Circulante) R$ 46.509,24",
      "C) DÉBITO Veículos (Imobilizado) R$ 100.000,00 | DÉBITO Encargos Financeiros a Transcorrer (Resultado) R$ 6.509,24 | CRÉDITO Caixa e Equivalentes de Caixa R$ 60.000,00 | CRÉDITO Financiamentos a Pagar (Passivo não Circulante) R$ 46.509,24",
      "D) DÉBITO Veículos (Imobilizado) R$ 106.509,24 | CRÉDITO Encargos Financeiros a Transcorrer (Passivo Circulante) R$ 6.509,24 | CRÉDITO Caixa e Equivalentes de Caixa R$ 60.000,00 | CRÉDITO Financiamentos a Pagar R$ 40.000,00"
    ],
    "correctAnswerIndex": 0,
    "explanation": "A alternativa A está correta. Segundo a NBC TG 12 e NBC TG 27, os ativos devem ser inicialmente reconhecidos pelo seu valor à vista (R$ 100.000,00). A diferença entre o total dos pagamentos a prazo e o preço à vista constitui juros embutidos (R$ 60.000 entrada + [6 x R$ 7.751,54] = R$ 106.509,24 pago no total). Portanto, os juros são de R$ 6.509,24. No reconhecimento inicial, esses juros não vão direto para o resultado, mas ficam numa conta redutora de passivo (Encargos Financeiros a Transcorrer), a débito. O crédito em financiamentos é o total das parcelas (R$ 46.509,24)."
  },
  {
    "id": "q_geral_22",
    "year": 2023,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Uma empresa (locatário) alugou um galpão para fins de continuidade de suas atividades de produção e, no ato da assinatura do contrato, ficou estabelecido que o aluguel teria vigência de doze meses. O pagamento desse aluguel deveria ser realizado mensalmente (R$ 4.000,00/mês), mas a empresa optou por quitá-lo integralmente no ato da assinatura do contrato, pagando ao proprietário o valor de R$ 48.000,00 (em dinheiro) pela antecipação total dos aluguéis. Considerando as informações apresentadas, assinale os lançamentos contábeis corretos para o reconhecimento inicial do contrato.",
    "options": [
      "A) DÉBITO Despesas com Aluguel de Imóveis – Galpão (Resultado) R$ 48.000,00 | CRÉDITO Aluguel Pago Antecipadamente (Ativo Circulante) R$ 48.000,00",
      "B) DÉBITO Aluguel de Imóvel Pago Antecipadamente – Galpão (Ativo Circulante) R$ 48.000,00 | CRÉDITO Caixa e Equivalentes de Caixa (Ativo Circulante) R$ 48.000,00",
      "C) DÉBITO Provisão para Aluguel de Imóvel – Galpão (Passivo Circulante) R$ 48.000,00 | CRÉDITO Caixa e Equivalentes de Caixa (Ativo Circulante) R$ 48.000,00",
      "D) DÉBITO Despesas com Aluguel de Imóveis – Galpão (Resultado) R$ 48.000,00 | CRÉDITO Caixa e Equivalentes de Caixa (Ativo Circulante) R$ 48.000,00"
    ],
    "correctAnswerIndex": 1,
    "explanation": "A alternativa B está correta. De acordo com o Princípio da Competência, despesas e receitas devem ser reconhecidas nos períodos a que se referem, independentemente do recebimento ou pagamento. Como a empresa pagou 12 meses antecipadamente, ela adquire um direito de uso futuro do imóvel. Logo, debita-se uma conta de Despesas Antecipadas no Ativo Circulante (como 'Aluguel Pago Antecipadamente') e credita-se a conta Caixa, refletindo a saída do dinheiro, sem afetar imediatamente o resultado."
  },
  {
    "id": "q_geral_23",
    "year": 2023,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Uma empresa notou que, no ano de 2022, o valor de um de seus ativos imobilizados diminuiu significativamente. A empresa optou por mensurar o valor justo do ativo usando o valor presente dos fluxos de caixa futuros líquidos de despesas de alienação, encontrando o valor justo de R$ 180.000,00. O ativo estava reconhecido pelo valor contábil de R$ 235.000,00. Assinale o correto lançamento que a empresa deveria realizar para que o valor contábil não excedesse o seu valor recuperável (NBC TG 01 - R4), admitindo que não havia razões para acreditar que o valor em uso excedesse o valor justo líquido de alienação.",
    "options": [
      "A) DÉBITO Despesas de Depreciação (Resultado) R$ 55.000,00 | CRÉDITO Depreciação Acumulada de Ativo Imobilizado R$ 55.000,00",
      "B) DÉBITO Perdas por Não Recuperabilidade (Resultado) R$ 55.000,00 | CRÉDITO Perdas Estimadas para Redução ao Valor Recuperável de Ativo Imobilizado (Ativo Não Circulante) R$ 55.000,00",
      "C) DÉBITO Perdas por Não Recuperabilidade (Resultado) R$ 55.000,00 | CRÉDITO Ajustes de Avaliação Patrimonial de Ativo Imobilizado (PL) R$ 55.000,00",
      "D) DÉBITO Perdas por Não Recuperabilidade (Resultado) R$ 55.000,00 | CRÉDITO Provisões para Retirada de Ativos Imobilizados (Passivo) R$ 55.000,00"
    ],
    "correctAnswerIndex": 1,
    "explanation": "A alternativa B está correta. De acordo com a NBC TG 01 (Redução ao Valor Recuperável / Impairment), quando o valor contábil (R$ 235.000) for superior ao valor recuperável (que é o maior entre valor justo líquido de despesas de alienação e valor em uso, neste caso sendo os R$ 180.000), a entidade deverá reconhecer imediatamente no resultado do exercício uma Perda por Desvalorização (Impairment) no valor da diferença (R$ 55.000). A contrapartida será uma conta retificadora do próprio ativo imobilizado."
  },
  {
    "id": "q_geral_24",
    "year": 2023,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Em 01/11/2021, determinada sociedade empresária contratou uma apólice de seguro para a sua frota de veículos, com cobertura para um período de três anos, com início imediato de vigência. O valor do prêmio do seguro foi de R$ 54.000,00. A sociedade empresária pagou metade do valor do prêmio à vista e parcelou o restante em três parcelas consecutivas mensais. Assinale a alternativa que indica os saldos corretos das contas contábeis no encerramento do exercício social, em 31/12/2021.",
    "options": [
      "A) Prêmio de seguro a apropriar – Ativo Circulante: R$ 12.000,00 / Despesa com seguros: R$ 2.000,00.",
      "B) Prêmio de seguro a apropriar – Ativo Circulante: R$ 18.000,00 / Despesa com seguros: R$ 3.000,00.",
      "C) Prêmio de seguro a apropriar – Ativo Circulante: R$ 36.000,00 / Despesa com seguros: R$ 3.000,00.",
      "D) Prêmio de seguro a apropriar – Ativo Circulante: R$ 18.000,00 / Despesa com seguros: R$ 36.000,00."
    ],
    "correctAnswerIndex": 1,
    "explanation": "A alternativa B está correta. A apólice de R$ 54.000 vigora por 3 anos (36 meses), o que gera uma apropriação de despesa mensal de R$ 1.500 (54.000 / 36). Em 2021, decorreram 2 meses de vigência (novembro e dezembro), resultando em uma despesa total de R$ 3.000 no exercício. O restante (R$ 51.000) continua como direito a apropriar. A classificação no Ativo Circulante diz respeito apenas aos próximos 12 meses após a data do balanço (janeiro a dezembro de 2022). Ou seja, 12 meses x R$ 1.500 = R$ 18.000 figurarão no Ativo Circulante. Os 22 meses remanescentes (R$ 33.000) figurarão no Ativo Não Circulante (Realizável a Longo Prazo)."
  },
  {
    "id": "q_geral_25",
    "year": 2023,
    "exam": "2",
    "topic": "Contabilidade Geral",
    "text": "Uma sociedade empresária apresentou os seguintes saldos de resultado no Balancete de 31/12/2022: Custo do Serviço Prestado R$ 22.000; Despesas com Água 350; Juros s/ Duplicatas a Pagar 250; Comissão s/ Vendas 1.000; Manutenção 500; Material de Expediente 270; Depreciação 700; Pró-Labore 1.300; Despesas Bancárias 320; Propaganda e Publicidade 800; Energia Elétrica 410; FGTS 290; INSS 900; Salários 3.600; Telefone 280; Vendas Canceladas 500; ISS 1.500; Receita de Serviços 50.000; Receita de Aplicação Financeira 260; Juros Recebidos de Clientes 340. A Demonstração do Resultado do Exercício (DRE) evidenciará Lucro Bruto e Resultado antes dos Tributos sobre o Lucro, respectivamente, de:",
    "options": [
      "A) R$ 24.200,00 e R$ 15.600,00.",
      "B) R$ 26.000,00 e R$ 15.630,00.",
      "C) R$ 27.800,00 e R$ 18.620,00.",
      "D) R$ 28.000,00 e R$ 17.630,00."
    ],
    "correctAnswerIndex": 1,
    "explanation": "A alternativa B está correta. A Receita Bruta é de R$ 50.000. Deduzem-se Vendas Canceladas (R$ 500) e o ISS (R$ 1.500), obtendo-se a Receita Líquida de R$ 48.000. Subtraindo o Custo dos Serviços (R$ 22.000), chegamos ao Lucro Bruto de R$ 26.000. Em seguida, as despesas operacionais somam R$ 10.400 (Água 350 + Comissão 1.000 + Manutenção 500 + Mat. Expediente 270 + Depreciação 700 + Pró-Labore 1.300 + Energia 410 + FGTS 290 + INSS 900 + Salários 3.600 + Telefone 280 + Propaganda 800). O Resultado Operacional (antes da parte financeira) é R$ 15.600. Por fim, o Resultado Financeiro líquido é de + R$ 30 (Receitas: 260+340=600 menos Despesas: 250+320=570). Portanto, o Resultado antes dos Tributos (LAIR) é 15.600 + 30 = R$ 15.630."
  }
  ]
}
