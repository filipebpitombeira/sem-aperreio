# Sem Aperreio

**▶ [Teste a demo online](https://filipebpitombeira.github.io/sem-aperreio/)** (use o *modo exemplo* para carregar dados de exemplo)

🇺🇸 [Read in English](README.md)

Finanças do MEI sem aperreio.

App web para organizar as finanças de um MEI: lançamentos (entradas, saídas e pró-labore), acompanhamento do teto de faturamento, reservas e checklist do DAS.

Feito com HTML, CSS e JavaScript puro, sem framework e sem build.

## Como rodar

1. Abra a pasta no VS Code.
2. Instale a extensão **Live Server** (Ritwick Dey).
3. Clique com o botão direito em `index.html` → **Open with Live Server**.

Também funciona abrindo o `index.html` direto no navegador.

## Onde os dados ficam

Rodando localmente, os dados são salvos no **localStorage** do navegador (chave `financas-mei-v1`).
Isso significa que eles ficam só naquele navegador e somem se você limpar os dados do site.

A versão publicada no Claude usa um banco de dados da plataforma (`claude.use("db")`).
Esse trecho fica na função `init()` em `app.js` e é ignorado automaticamente fora do Claude.
Os dados das duas versões **não** se sincronizam.

## Estrutura

```
index.html   estrutura da página (seções, formulário, tabelas)
style.css    visual (cores em :root, tema claro/escuro, layout responsivo)
app.js       toda a lógica
```

Principais partes do `app.js`:

| Função / constante | O que faz |
| --- | --- |
| `CATS` | Categorias de entrada, saída e pró-labore |
| `limiteDe(ano)` | Teto do MEI por ano (81 mil até 2026, 110 mil em 2027, 140 mil a partir de 2028) |
| `somas(lista)` | Soma entradas, saídas, pró-labore e lucro |
| `drawSea()` | Desenha a orla: a jangada é o faturamento e o farol é o teto do MEI |
| `renderTop()` | Número do ano, mensagem do teto e alerta de programação |
| `renderMes()` | Resumo do mês em formato de caderno de contas |
| `renderChart()` | Gráfico de barras do ano |
| `renderLista()` | Tabela de lançamentos, filtro e busca |
| `renderCfg()` | Pró-labore e reservas |
| `renderDas()` | Checklist do DAS e prazo da DASN-SIMEI |
| `makeDemo()` | Dados fictícios do modo exemplo |
| `init()` | Carrega os dados (banco do Claude ou localStorage) |

Cada lançamento é um objeto assim:

```js
{ id: "t...", data: "2026-11-20", tipo: "entrada" | "saida" | "prolabore",
  cat: "Manutenção e reparo", desc: "Cliente X", valor: 150, criado: 1763... }
```

## Ideias para evoluir

- Editar um lançamento (hoje só dá para excluir e lançar de novo)
- Exportar e importar backup em JSON
- Cadastro de clientes e relatório de quem mais gera receita
- Categorias personalizadas
- Backend próprio (Node + SQLite ou Supabase) com login, para sincronizar entre aparelhos
- Migrar para React ou Vue como exercício

> Os limites e regras do MEI no app são informativos. Confirme decisões com um contador.

## Visual

Cores em `:root` no `style.css`: cal, mar fundo, mar raso, sol, urucum, mandacaru e tinta azul-noite, com tema claro e escuro. Fontes: Alfa Slab One (títulos e números grandes) e Figtree (texto), do Google Fonts.

## Logo

Os arquivos ficam em `assets/logo/`, em três versões (jangada, mandacaru e cordel):

- `*-logo.svg` / `*-logo.png`: logo completo, com nome e lema. Os SVGs já trazem as fontes embutidas (Alfa Slab One e Inter, licença OFL).
- `*-icone.svg` / `*-icone.png`: ícone quadrado (512 px no PNG) para favicon, app ou redes sociais.

**Logo oficial: Xilogravura** (`cordel-logo.svg` e `cordel-icone.svg`). O favicon e o cabeçalho do app usam o ícone da xilogravura; a jangada continua só como ilustração da orla, que mostra o faturamento. Para trocar, mude a linha `<link rel="icon">` no `index.html`.

Paleta: sol `#F2B705` · barro `#D9541E` · mar `#0F5E8C` · mandacaru `#2F6B3A` · cordel `#E8D3A9` · tinta `#1E1A16`.
