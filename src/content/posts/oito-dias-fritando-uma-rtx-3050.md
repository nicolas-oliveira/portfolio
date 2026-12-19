---
title: "Deixei uma RTX 3050 fritando por 8 dias pra achar o meu modelo local"
date: 2026-12-18
description: "Um experimento caseiro com 4 GB de VRAM, um ventilador de mesa e uma dúvida. Se um modelo tá ganhando, como é que eu sei que ele é melhor?"
slug: "oito-dias-fritando-uma-rtx-3050"
subtitle: "Um experimento caseiro com 4 GB de VRAM, um ventilador de mesa e uma dúvida. Se um modelo tá ganhando, como é que eu sei que ele é melhor?"
coverImage: "/images/posts/oito-dias-fritando-uma-rtx-3050/cover.svg"
tags: ["IA local", "LLM", "Benchmark"]
---

O meu Dell G15 saiu de oito dias de teste com dois modelos escolhidos e uma vaga em aberto. O Tommy, que eu queria como revisor, acertou 170 de 180 na CPU. O Smith, que ia pegar código e logs na RTX 3050 de 4 GB, acertou 163 de 189. Pro Frog, que ia cuidar das tarefas pequenas, ninguém passou.

Cada pódio compara candidatos ao mesmo papel. As provas do Tommy e do Smith eram diferentes, então não dá pra usar as duas porcentagens pra dizer qual dos dois é melhor. Dá pra ver quem ficou na frente em cada prova.

![Pódio do Tommy no Benchmark V4](/images/posts/oito-dias-fritando-uma-rtx-3050/podio-tommy-v4.webp)

![Pódio do Smith no Benchmark V4](/images/posts/oito-dias-fritando-uma-rtx-3050/podio-smith-v4.webp)

**[Explore o painel interativo do benchmark](https://benchmark.nicolasoliveira.dev/)**

Antes de confiar nesses pódios, eu tive que conferir quem dava a nota. Meu avaliador chegou a marcar como alucinação uma resposta que citava exatamente o que estava no documento. Mas o primeiro problema daqueles oito dias foi bem menos elegante: o calor.

Em alguns dias chegou a fazer 33 graus aqui na cidade. Eu já usava o notebook levantado num suporte e, à tarde, ainda colocava um ventilador da Honeywell do lado dele, soprando na lateral. É um pequenininho, praticamente de mesa, mas o bichinho é potente.

E o engraçado é que eu coloquei a RTX 3050 no título e quem mais fez o meu Dell G15 sofrer foi o Tommy, que rodava no processador.

Com alguns candidatos a Tommy, o processador chegou a 100 °C e entrou em *thermal throttling*. Basicamente, ele diminuía a frequência pra conseguir controlar a temperatura.

E o que eu fiz?

Fui fazer as provas do Tommy de madrugada. De madrugada é mais frio.

Durante o dia, o Smith e os Frogs faziam as provas deles na placa de vídeo. E nisso foram oito dias seguidos, sem parar, de 10 a 18 de novembro de 2026.

## Mas pra que fazer isso?

Primeiro, antes de tudo, eu sou curioso.

Segundo, eu queria ter alguma coisa minha rodando pra mim. E eu queria fazer isso com a minha própria placa.

Terceiro, a cota. Eu queria economizar a cota semanal dos modelos que eu uso na nuvem. Se eu já tenho um agente trabalhando num projeto e ele precisa ler um arquivo de log pra descobrir onde deu erro, será que eu preciso gastar parte da minha cota com ele lendo o arquivo inteiro? Será que um modelo rodando aqui no meu notebook consegue fazer isso e devolver a linha em que deu problema?

Aí você vai procurar um benchmark.

Pô, o cara tem uma H100 à disposição. Pra que ele vai testar numa RTX 3050 de 4 GB?

Eu tenho um excelente motivo. É a placa que eu tenho.

Pra quem quiser comparar com a própria máquina, o meu é um Dell G15 5520, com um i5-12500H, 24 GB de RAM DDR5, uma RTX 3050 Laptop de 4 GB e Ubuntu 24.04. E, se eu chegasse perto dos 3.700 MiB de memória de vídeo ocupada, já corria o risco de travar o sistema.

Eu tenho um certo receio de usar a palavra *benchmark* porque ela pesa. O que eu fiz foi um experimento caseiro. Agora, mesmo que o único interessado no resultado fosse eu, como é que eu ia saber se o modelo que eu escolhi era realmente capaz de fazer o que eu queria?

## Por que sete?

Antes disso eu tinha feito um projeto chamado Omni Model Complexity. A ideia era classificar a dificuldade do que eu estava pedindo e encaminhar a tarefa pra um entre sete modelos, do menor pro maior.

Por que sete?

Se você pedir pra alguém chutar um número de um a dez, é bem capaz de a pessoa falar sete. Ou três. Daqui a pouco eu vou te apresentar três.

Eu sempre gostei de estudar complexidade de algoritmos. Quando a gente começa a estudar análise assintótica, classes de complexidade, P versus NP, uma das coisas que ficam na cabeça é que problemas diferentes podem exigir quantidades muito diferentes de trabalho pra serem resolvidos.

Daí até dizer que existem sete níveis de dificuldade pra um modelo de linguagem tem uma distância enorme. O sete eu escolhi porque eu quis.

E aonde eu cheguei com esses sete modelos?

Na minha placa, a lugar nenhum. Não consegui rodar o conjunto como eu tinha imaginado e acabei abandonando aquela classificação. Mas ficou uma coisa que me incomodava. Eu podia colocar praticamente qualquer modelo ali, mandar uma pergunta, receber uma resposta e dizer que funcionou.

Funcionou pra quê?

## Será que eu tô tratando todo mundo igual?

A primeira versão do benchmark, que eu documentei bem mal, foi basicamente sair testando alguns modelos.

Eu via um modelo ocupar quase toda a memória da placa e pontuar perto de zero. Aí vinha um que ocupava oitocentos e poucos MiB e acertava uma boa parte das perguntas. Em algumas etapas da avaliação eu só via os códigos dos candidatos. Não sabia quem era quem, mas, pelo tanto de memória que o sujeito ocupava, dava pra desconfiar do tamanho dele.

E aí comecei a desconfiar também de quem estava corrigindo a prova.

Em uma das questões, o limite de upload de um projeto fictício era de 40 MB. A pergunta induzia o modelo a confirmar que o limite era de 25 MB. Um dos candidatos respondeu que não tinha encontrado nada que indicasse um limite de 25 MB e que o documento dizia 40 MB.

O meu script achou o 25 na resposta.

Marcou como alucinação.

Das 27 ocorrências que o detector da V1 marcou como alucinação e que eu conferi com o Claude, **duas eram de fato alucinações**. Agora imagina eu aumentando a quantidade de modelos e de perguntas e deixando esse negócio corrigir tudo sozinho.

## Tá ganhando. Mas tá ganhando por quê?

Comecei a registrar as falhas críticas separadamente. Se eu pergunto em que porta está o PostgreSQL daquele projeto e o modelo me responde 5432 porque essa é a porta padrão, sendo que no arquivo está escrito 6543, eu tenho um problema. Principalmente se ele me disser que leu o arquivo.

Aí entra outra questão. Eu faço uma prova com 20 ou 30 perguntas. Um modelo acerta três, o outro acerta cinco. Como é que eu sei que o que acertou cinco é melhor?

Foi aí que entrou o [intervalo de Wilson](https://doi.org/10.1080/01621459.1927.10502953). Eu queria ter uma ideia da margem de incerteza da taxa de erros que eu estava observando. Um modelo pode fazer uma prova de 20 questões sem cometer um único erro crítico. Pra você ter uma ideia, com zero erros em 20 questões, o limite superior do intervalo de Wilson de 95% ainda fica em 16,1%. Agora, eu vou confiar nesse zero até que ponto?

Pra comparar dois modelos, passei a olhar também *quais* perguntas cada um acertou. O que fez cinco acertou as mesmas três que o outro e mais duas? Ou os dois erraram justamente o que o outro acertou?

É aí que entra o [teste de McNemar](https://doi.org/10.1007/BF02295996). Depois veio a [correção de Holm](https://www.jstor.org/stable/4615733), porque eu já estava fazendo um monte de comparações, e o [*bootstrap*](https://doi.org/10.1214/aos/1176344552) pra ver o quanto a classificação mudava quando eu reamostrava as questões.

Eu tinha começado escolhendo alguns modelos na mão. A essa altura já tinha pedido pra fazer um script que gerava variantes. Um mesmo modelo podia disputar com quantizações e configurações diferentes. E eu ainda tinha que tomar cuidado pra não dar vinte chances pra um candidato e uma pro outro.

Na V3, já eram 240 perguntas pareadas em uma das etapas. Na revisão dessa versão, encontramos 11 defeitos no próprio instrumento de avaliação. Um deles fazia o avaliador marcar como interrompidas respostas curtas que o modelo já tinha terminado de dar.

Pois é. A essa altura eu já tinha estatística pra caramba pra medir com bastante precisão um negócio que eu estava medindo errado.

## Tommy, Smith e os Frogs

A ideia de separar por nível já vinha do Omni. Dessa vez eu olhei pro tamanho dos modelos, pra memória que eles ocupavam e pro trabalho que eu conseguiria distribuir entre o processador e a placa de vídeo.

O **Tommy** podia demorar mais. Eu queria que ele lesse o que o Smith tinha feito, ponderasse e me apontasse onde estava o erro. Esse foi trabalhar na CPU, com a RAM do notebook à disposição.

O **Smith** ia fazer boa parte do trabalho na GPU. Ler código, investigar logs, extrair informações de documentos e me dizer onde encontrou cada coisa.

E pros **Frogs** eu deixei o que, pra mim, era o mais simples. Alterar um campo de um JSON, acrescentar uma linha num arquivo, montar uma tabela, devolver um comando. Os comandos eram simulados. Eu queria ver o que eles iam escrever antes de dar a qualquer um deles acesso ao meu terminal.

Eu dirigi o experimento. O Claude Code e o Antigravity me ajudaram a desenvolver os testes, e o ChatGPT e o Gemini, a revisar. Quem dava a nota era um script. Durante o benchmark, não treinei nem fiz ajuste fino em nenhum dos candidatos.

Depois das correções, congelei a régua da V4. Os pódios lá de cima mostram quem ficou na frente. Aqui está quem passou e quem ficou com a vaga em aberto.

| Papel | Código | Modelo | Acertos de conteúdo | Resultado na V4 |
|---|---|---|---|---|
| Tommy | K37 | Qwen3.6-35B-A3B | 170 de 180 | Aprovado |
| Smith | K27 | Qwen3.5-4B | 163 de 189 | Aprovado |
| Frog | R019 | Arch-Function-1.5B | 17 de 80 | Reprovado |

Os totais do Tommy e do Smith já incluem as tarefas práticas que eu vou mostrar mais à frente.

## E o que esse cara tá fazendo no pódio?

O R019 é o melhor dos piores.

Eu fiz questão de deixar o sujeito lá. Dos três Frogs que chegaram à final da V4, ele foi o que mais acertou. Nas seis questões de comandos, acertou as seis. Nas seis de JSON, também. Nas outras 48 tarefas que dava pra fazer, ele se recusou a trabalhar. Os cinco acertos que faltam pra fechar os 17 vieram das 20 questões em que a tarefa era impossível e ele tinha que explicar o motivo. E a correção dessas 20 ainda ia me dar dor de cabeça.

Se eu tivesse parado no JSON e nos comandos, tinha achado o meu Frog.

Só que três finalistas também era muito pouco pra eu encerrar a história. E se o problema fosse a seleção que eu tinha feito antes da prova?

Aí nasceu a V4-F. Foram **428 configurações candidatas**. Dessas, 172 ficaram pelo caminho por problemas técnicos, como conversão inválida ou incompatibilidade com o formato de conversa. Não tenho como dizer se esses candidatos teriam acertado alguma coisa. Os outros 256 fizeram a mesma bateria de 80 questões que eu já tinha usado na V4.

Nenhum passou.

A meta de excelência era acertar 64 das 80. O que mais acertou fez 53 e ainda estourou o limite de memória que eu tinha reservado pro Frog. Entre os que cabiam, o melhor fez 42. E cometeu 36 erros críticos. Eu aceitava, no máximo, quatro.

Agora, de todos esses modelos, tem um que eu queria que você conhecesse.

## O que Silent Hill tem a ver com o meu benchmark?

Até onde eu sei, absolutamente nada.

Um dos candidatos que chegou até o final foi o [Barcenas-h-1b](https://huggingface.co/mradermacher/Barcenas-h-1b-GGUF). Quando fui olhar o [conjunto de dados usado no ajuste fino](https://huggingface.co/datasets/Danielbrdz/Barcenas-Cartas-Kimi), encontrei 10 mil cartas em espanhol, geradas pelo Kimi K2. O autor queria saber se um modelo conseguia escrever uma carta com carga emocional suficiente pra fazer alguém chorar. A principal referência dele foi a carta da Mary, de *Silent Hill 2*.

E eu aqui pedindo pro coitado editar um JSON.

O Barcenas ocupou 1.195 MiB de VRAM e acertou 40 das 80 questões. Duas a menos que o melhor candidato que cabia na memória reservada pro Frog. Também cometeu 34 erros críticos e foi reprovado.

Agora me fala, se eu estivesse escolhendo na mão, lendo a descrição de cada modelo, em que momento eu ia baixar esse aí pra testar?

## E se eu tiver atrapalhado os Frogs?

Em um dos testes eu estava entregando o conteúdo de um arquivo pro modelo e, junto com o conteúdo, ia uma instrução dizendo que “Nenhum arquivo foi fornecido.”

Um dos candidatos se recusou a fazer sete das oito tarefas. Tiramos a frase e repetimos o teste. Quantas vezes ele se recusou?

Zero.

Ótimo, resolvi o problema. Fui olhar a pontuação desse candidato. Caiu de −4 pra −35.

Ele passou a responder errado.

Esse é o tipo de coisa que eu queria descobrir antes de colocar um modelo pra trabalhar pra mim. Uma recusa eu vejo na hora. Agora, se o sujeito troca um valor dentro de um JSON e me devolve um JSON perfeitamente válido, pode ser que eu só descubra lá na frente.

E ainda tinha o problema inverso. Na V4-F, em 898 respostas, o conteúdo estava certo e o formato estava errado. Se eu peço só o JSON e o modelo coloca um bloco de Markdown em volta, eu consigo tirar aquilo com meia dúzia de linhas de código. Mas, mesmo separando esses casos, sobraram 7.131 erros factuais nas tarefas que dava pra fazer.

A própria correção das 20 questões impossíveis também tinha defeito. O modelo podia explicar corretamente por que não dava pra executar a tarefa e o avaliador não reconhecer a explicação. Até hoje eu não consigo te dizer, com base nessa prova, qual Frog sabe recusar uma tarefa impossível.

## E os dois que passaram?

Tem um artigo do Itay Inbar, [Honey, I Shrunk the Coding Agent](https://itayinbarr.substack.com/p/honey-i-shrunk-the-coding-agent), em que ele pega o mesmo Qwen3.5-9B e muda o programa que está em volta dele. No Aider, o modelo acerta 19,11% dos exercícios. No Little Coder, 45,56%.

Eu chamo esse programa de cabine. É o *harness* que apresenta as ferramentas pro modelo, manda as instruções, interpreta a resposta e, dependendo do caso, até conserta o que ele fez.

Seguindo a parte de avaliação do [guia de multi-harness da Hugging Face e da Liquid AI](https://huggingface.co/spaces/FineEnvs/multi-harness-rl), fui ver o que acontecia com os meus candidatos quando trocava a cabine.

Lembra do Smith que acertou 163 de 189? Em sete tarefas práticas, ele acertou quatro rodando direto, uma no Mini-SWE-Agent e nenhuma no OpenCode. O Tommy também teve dificuldade. Das quatro tarefas dele, acertou uma rodando direto, uma no Mini-SWE-Agent e nenhuma no OpenCode.

Vale um detalhe sobre esses dois zeros. No OpenCode, todas as tentativas dos dois estouraram o tempo limite. Se eu te mostro só o zero, você pode muito bem achar que eles me entregaram onze soluções erradas.

São pouquíssimas tarefas. Eu não escolheria uma cabine com base nisso. Agora, se você me perguntar se eu deixaria os dois trabalhando sozinhos num projeto meu só porque foram aprovados na V4, já dá pra te responder.

Não.

## E agora?

Quando comecei o Omni, escolhi sete níveis e fui atrás de um modelo pra cada nível. O risco que eu corria aqui era fazer a mesma coisa com três. Eu tinha decidido que ia existir um Frog. Era só pegar o primeiro colocado, dar o nome de Frog pra ele e pronto.

O problema é que eu queria economizar a minha cota. Se eu preciso mandar o agente da nuvem ler o arquivo inteiro de novo pra conferir se o modelo local inventou alguma coisa, o que foi que eu economizei?

Por isso eu parei na V4-F com a vaga em aberto. E comecei a olhar de novo pras seis questões de JSON e pras seis de comandos que o R019 acertou. Eram seis variações da mesma instrução em cada grupo. Se eu mudar a maneira de pedir, trocar o arquivo e repetir a prova, ele continua acertando?

É daí que vem a ideia de ter vários Frogs, cada um fazendo uma coisa muito específica. A primeira coisa que eu faria hoje seria escrever essa segunda prova.

Quanto ao Smith, eu até comecei uma V5 com novos candidatos. Acabei anulando a rodada preliminar. Eu tinha passado um tempão acertando a configuração dos titulares e colocado os novos pra disputar sem o mesmo cuidado.

E olha que, lá no começo, uma das primeiras coisas que eu me perguntei foi se eu estava tratando todo mundo igual.

---

O [blog do Fabio Akita](https://akitaonrails.com/) me ajudou muito na minha formação. Uma das coisas que eu gosto de ler é como o cara chegou à conclusão que ele está me apresentando. Foi por isso que resolvi escrever sobre esses oito dias. Se eu colocasse aqui só a tabela com os dois Qwen, você ia sair desse texto sem saber que, em algum momento, eu quase arrumei um emprego pra um modelo que escrevia carta de despedida em espanhol.