---
title: "Quando a rede neural faz uma fofoca"
date: 2026-12-26
description: "Um experimento interativo com redes neurais, desenho, pesos e a fofoca que volta pelas camadas."
slug: "quando-a-rede-neural-faz-uma-fofoca"
subtitle: "Um experimento interativo com redes neurais, desenho, pesos e a fofoca que volta pelas camadas."
coverImage: "/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-11.webp"
tags: ["IA", "Redes neurais", "Python"]
---

Existe algum problema que você já pensou ser um bicho de sete cabeças? Pois é, eu achei isso das redes neurais, mas, como alguém que precisa aprender a nadar, pulei na piscina para aprender a nadar.

Há alguns meses, durante a pós-graduação fiz um programa que tava me coçando para tirar minhas dúvidas sobre como uma rede de múltiplas camadas pensa, ou será que não pensa?

Fiz o desafio pra mim mesmo, colocar primeiro para identificar números, depois letras, queria que fosse interativo, intuitivo igual um game, por isso escolhi o `pygame`. Essa biblioteca serve como luva pra esse projeto, ver os pesos das camadas ver como tudo se conecta, tudo começou a se encaixar, para a rede, a estrutura de dados é a mais importante pra isso o centro da aplicação gira em torno do neurônio que em Python é assim:

```python
def forward(self, x, activation='relu'):
    self.a = [x]
    self.z = []
    for i in range(len(self.W)):
        z = np.dot(self.a[-1], self.W[i]) + self.b[i]
        self.z.append(z)

        if i == len(self.W) - 1:
            exp_z = np.exp(z - np.max(z, axis=1, keepdims=True))
            a = exp_z / np.sum(exp_z, axis=1, keepdims=True)
        else:
            if activation == 'relu':
                a = np.maximum(0, z)
            elif activation == 'leaky relu':
                a = np.where(z > 0, z, 0.01 * z)
            elif activation == 'sigmoid':
                a = 1 / (1 + np.exp(-np.clip(z, -250, 250)))
            elif activation == 'tanh':
                a = np.tanh(z)
            elif activation == 'silu':
                a = z / (1 + np.exp(-np.clip(z, -250, 250)))
            elif activation == 'gelu':
                a = 0.5 * z * (1 + np.tanh(np.sqrt(2 / np.pi) * (z + 0.044715 * np.power(z, 3))))
            elif activation == 'softmax':
                e_z = np.exp(z - np.max(z, axis=1, keepdims=True))
                a = e_z / np.sum(e_z, axis=1, keepdims=True)
        self.a.append(a)
    return self.a[-1]
```

Porém a linha que representa o cálculo dos neurônios de uma camada inteira, que na linguagem técnica é uma transformação afim ou pré-ativação da camada:

```python
z = np.dot(self.a[-1], self.W[i]) + self.b[i]
self.z.append(z)
```

Observe que o código é basicamente matemática, e tem que ser porque no fim das contas são multiplicações de matrizes e somas ponderadas. Mas o que ela está somando exatamente?

Somando cada quadrado ou pixel: aceso ou apagado, uma malha de 14×14 linhas e colunas totalizando 196 pixels, cada representado por um valor de entrada que você desenha ao vivo:

![Malha de desenho de 14 por 14](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-01.webp)

Mas eu não me contentei em ficar apenas com números, fui para letras, matemática, formas como triângulo, círculo etc. e até letras gregas:

![Modos de classificação do Classifier Pro](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-02.webp)

O programa vai rodar um treinamento com conjuntos de desenhos feitos por humanos à mão e exemplos sintéticos. Nos conjuntos MNIST e EMNIST, o formato IDX (arquivos ubyte) guarda os números que representam a intensidade de cada pixel sem precisar de arquivos PNG ou JPEG. O tamanho original varia, mas as imagens são convertidas para ficarem do tamanho do projeto, algumas coleções estão dentro desses links: [Espelho oficial autorizado dos números - Yann LeCun](https://github.com/cvdfoundation/mnist) e [The EMNIST Dataset](https://www.nist.gov/itl/products-and-services/emnist-dataset?utm_source=chatgpt.com)

Algumas imagens reais do desenho:

![Exemplo manuscrito de pi](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-03.webp)![Exemplo manuscrito de a minúsculo](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-04.webp)![Símbolo matemático manuscrito](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-05.webp)![Exemplo de divisão manuscrita](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-06.webp)

A ativação oculta como filtro das camadas do meio, com transições mais suaves ou até mesmo probabilidades e estatísticas mais sofisticadas, se a ReLU produzir sempre zero e o gradiente do neurônio também ficar zerado, ele pode ser considerado morto:

![Funções de ativação oculta](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-07.webp)

O otimizador é a regra que ajusta os pesos para reduzir o erro (loss) da rede:

![Otimizadores disponíveis](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-08.webp)

Nas camadas do meio fiz a configuração de criar como você quiser, a entrada e a saída dependem exclusivamente do que estamos estudando e isso não muda, podendo colocar mais camadas ou menos, mais neurônios ou menos:

![Configuração das camadas ocultas](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-09.webp)

Na prática a diferença fica na largura e profundidade, larga: tenta aprender muitos padrões numa mesma etapa escondida, profundidade: tenta aprender por etapas cada camada transforma o que recebeu e passa o resultado para a próxima camada.

Outro conceito importante é o backpropagation que a rede precisa "passar para trás a informação do erro", pensa que é como se fosse uma fila contando fofoca pra frente até chegar no que foi fofocado, mas se for só pra frente vira "telefone sem fio" para resolver isso a gente inverte a comunicação, a pessoa fofocada precisa passar para trás o erro da fofoca de volta pra origem, a isso chamamos de backpropagation, voltando como gradientes (medidas de como cada peso influencia o erro):

```python
def train_step(self, x, y, activation='relu', optimizer='adam', lr=0.01):
    m = x.shape[0]
    self.forward(x, activation)

    dz = self.a[-1] - y
    loss = -np.mean(np.sum(y * np.log(self.a[-1] + 1e-8), axis=1))
    self.t += 1

    for i in reversed(range(len(self.W))):
        dw = np.dot(self.a[i].T, dz) / m
        db = np.sum(dz, axis=0, keepdims=True) / m

        if i > 0:
            da = np.dot(dz, self.W[i].T)
            if activation == 'relu':
                dz = da * (self.z[i - 1] > 0)
            elif activation == 'leaky relu':
                dz = da * np.where(self.z[i - 1] > 0, 1, 0.01)
            elif activation == 'sigmoid':
                dz = da * (self.a[i] * (1 - self.a[i]))
            elif activation == 'tanh':
                dz = da * (1 - np.power(self.a[i], 2))
            elif activation == 'silu':
                sig_z = 1 / (1 + np.exp(-np.clip(self.z[i - 1], -250, 250)))
                dz = da * (sig_z + self.a[i] * (1 - sig_z))
            elif activation == 'gelu':
                x_z = self.z[i - 1]
                cdf = 0.5 * (1.0 + np.tanh(np.sqrt(2 / np.pi) * (x_z + 0.044715 * np.power(x_z, 3))))
                pdf = np.exp(-0.5 * np.power(x_z, 2)) / np.sqrt(2 * np.pi)
                dz = da * (cdf + x_z * pdf)
            elif activation == 'softmax':
                da_sum = np.sum(da * self.a[i], axis=1, keepdims=True)
                dz = self.a[i] * (da - da_sum)
```

Como nada é perfeito percebi que as imagens de alguns símbolos de matemática e letras gregas tinham sido substituídas por riscos iguais durante a preparação dos dados para o treino, o que atrapalhou bastante o progresso de aprendizado das redes:

![Problema nos dados de treinamento](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-10.webp)

A conclusão é: algo complexo só é complexo porque é desconhecido, a partir do momento que você consegue explicar pra si mesmo de forma simples, não deixa de ser complexo, mas deixa de ser um monstro que você ainda não conseguiu enfrentar.

![Interface completa do Classifier Pro](/images/posts/quando-a-rede-neural-faz-uma-fofoca/imagem-11.webp)
