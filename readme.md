# Desafio: Classificador de nivel de heroi

Projeto desenvolvido em JavaScript para o desafio da DIO "Classificador de nivel de heroi".

O programa recebe o nome de um heroi e a quantidade de experiencia (XP), verifica o nivel correspondente e exibe o resultado no console.

## Tecnologias

- JavaScript
- Node.js

## Como funciona

Cada intervalo de XP corresponde a um nivel:

| Quantidade de XP | Nivel |
| --- | --- |
| Menor ou igual a 1.000 | Ferro |
| 1.001 a 2.000 | Bronze |
| 2.001 a 5.000 | Prata |
| 5.001 a 7.000 | Ouro |
| 7.001 a 8.000 | Platina |
| 8.001 a 9.000 | Ascendente |
| 9.001 a 10.000 | Imortal |
| Maior ou igual a 10.001 | Radiante |

## Como executar

1. Instale o Node.js.
2. Abra o terminal na pasta do projeto.
3. Execute o arquivo:

```bash
node index.js
```

Antes de executar, informe o nome e a XP do heroi nas variaveis `nomedoHeroi` e `quantidadedeXP`, por exemplo:

```javascript
let nomedoHeroi = "Arthas";
let quantidadedeXP = 6500;
```

Saida esperada:

```text
O Heroi de nome Arthas esta no nivel de Ouro
```

## Estrutura do projeto

- `index.js`: codigo principal com os dados do heroi e a classificacao por XP.
- `readme.md`: documentacao do projeto.

