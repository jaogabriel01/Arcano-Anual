# Arcano Anual 2027 🌙

Site de consulta do **arcano anual** no Tarô de Marselha. Informe o dia e o mês de nascimento e receba a carta do seu ano de 2027, com um texto sobre tema central, forças, desafios, conselhos e mensagem final.

É uma página estática em HTML, CSS e JavaScript puro: sem backend, sem instalação e sem chamadas a servidores externos. Os dados digitados não são enviados nem salvos.

## Como usar

Baixe o projeto e abra o arquivo `index.html` no navegador.

## Como o arcano é calculado

1. Somam-se os dígitos do dia e os do mês, separadamente.
2. Somam-se os dígitos do ano: 2 + 0 + 2 + 7 = 11.
3. Somam-se os três resultados.
4. Se o total passar de 22, os dígitos são somados de novo, até ficar entre 1 e 22.

Exemplo para **15/07**:

```
1+5 + 0+7 + 2+0+2+7 = 24  →  2+4 = 6  →  VI, Os Enamorados
```

A numeração vai de 1 a 22, com **O Louco como 22**.

> Com o ano fixo em 2027, os totais vão de 13 a 31. Por isso, O Mago (I), A Papisa (II) e O Enforcado (XII) não saem para nenhuma data.

Datas inexistentes, como 31/02 ou 31/04, são recusadas. A data 29/02 é aceita.

## Recursos

- Cartas dos 22 arcanos desenhadas em SVG
- Virada da carta, névoa e brasas ao fundo, texto com entrada gradual
- Respeita a preferência de movimento reduzido do sistema
- Layout pensado primeiro para celular, adaptado a tablet e desktop
- Fontes embutidas, funciona sem internet

## Estrutura

```
├── index.html            página principal
├── assets/
│   └── favicon.svg
├── css/
│   ├── style.css         visual e responsividade
│   ├── fontes.css        fontes embutidas
│   └── LICENCA-FONTES.txt
├── js/
│   ├── app.js            formulário, validação e animações
│   ├── arcanos.js        textos dos 22 arcanos
│   ├── calculo.js        cálculo e validação de datas
│   └── ilustracoes.js    desenhos das cartas
└── testes/
    └── testes.js         testes do cálculo
```

## Testes

Requer [Node.js](https://nodejs.org). O site em si não precisa dele.

```bash
node testes/testes.js
```

## Publicação

- **GitHub Pages:** envie o projeto para um repositório e, em *Settings → Pages*, escolha *Deploy from a branch*, `main`, `/ (root)`.
- **Netlify Drop:** arraste a pasta do projeto para [app.netlify.com/drop](https://app.netlify.com/drop).

## Aviso

O tarô é uma linguagem simbólica para refletir sobre a vida. Ele não garante acontecimentos nem substitui orientação médica, psicológica, jurídica ou financeira.

## Créditos

Criado por **Jão Gabriel Dev** · [GitHub](https://github.com/jaogabriel01/Arcano-Anual)

Fontes Cinzel, Cinzel Decorative e EB Garamond sob a [SIL Open Font License 1.1](css/LICENCA-FONTES.txt).
