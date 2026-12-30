# Operação do site Alemão Pneus

Manual de quem cuida do site. Este repositório pode ser lido por qualquer pessoa: **nunca escreva senha, chave ou dado de cliente aqui.**

## Como o site é montado

| Parte | Onde fica | O que faz |
|---|---|---|
| Site (`/`, `/catalogo/`, `/termos/`, `/privacidade/`) | Vercel | Páginas prontas em HTML, CSS e JS, sem etapa de compilação |
| Painel (`/gestao/`) | Vercel | Login pelo Supabase, com verificação em duas etapas |
| `api/estoque` | Vercel | Recebe a lista do Master e grava no banco |
| `api/placa`, `api/pecas` | Vercel | Consulta de carro e peças pela placa (desligadas sem chave) |
| Textos, horário e campanhas da página inicial | `assets/loja.js` | Tudo o que a loja costuma mudar, num arquivo só |
| Banco | Supabase | Catálogo, equipe, histórico e contagem de visitas |
| `data/pneus.json` | Repositório | Última tabela da loja. Vale enquanto o banco não tiver nenhum pneu |

Fluxo do estoque: Master → programa da loja → `POST /api/estoque` → Supabase → catálogo. Se a lista parar de chegar, o site mostra a data da tabela e, depois de 30 dias, esconde os preços.

## Variáveis de ambiente (Vercel → Settings → Environment Variables)

| Nome | Para quê |
|---|---|
| `ESTOQUE_TOKEN` | Senha longa (32 ou mais caracteres) entre o programa da loja e a Vercel |
| `SUPABASE_SERVICE_KEY` | Gravação do estoque. Nunca vai para o navegador |
| `CONSULTA_PLACA_KEY` | Consulta de placa |
| `PECAS_KEY` | Catálogo de peças |

Trocar uma chave: criar a nova no fornecedor, trocar na Vercel, publicar de novo, testar e só então apagar a antiga.

## Publicar

1. Trabalhar numa branch e testar na prévia.
2. Rodar os testes (abaixo) e `node ferramentas/vigia.js <endereço da prévia> --previa`.
3. Anotar qual publicação está no ar na Vercel (Deployments → Production).
4. Com autorização, levar a branch para a `main`. O domínio está preso por um rollback: é preciso promover a publicação nova na Vercel.
5. Rodar `node ferramentas/vigia.js https://www.alemaopneusbotucatu.com.br` e conferir pedido, WhatsApp e mapa num celular.

**Voltar atrás:** Vercel → Deployments → publicação anterior → Instant Rollback. O banco não muda junto.

## Banco

Ordem dos arquivos em `supabase/`: `customer_area_and_privacy_analytics.sql` e `analytics_retention_and_quota.sql` (já aplicados), depois `painel_equipe.sql`, **só com o painel novo no ar**. Para desfazer: `painel_equipe_desfazer.sql`, que não apaga dados.

**Cópia de segurança (o plano grátis não faz):** antes de qualquer SQL e uma vez por semana, `supabase db dump --linked -f banco.sql` e `supabase db dump --linked --data-only -f dados.sql`. Guardar fora do repositório, com senha. **Ensaio de restauração** a cada três meses: carregar a cópia num projeto Supabase vazio e contar as linhas.

## Equipe e acessos

- Pessoa nova: Supabase → Authentication → Users → convidar. Depois, painel → Equipe → Adicionar com a função certa.
- Saiu da loja: painel → Equipe → desligar o acesso (vale na hora) e remover a conta no Supabase.
- Perdeu o celular do código: entrar com o aparelho reserva. Sem reserva, um responsável com acesso ao Supabase confirma a identidade da pessoa **por ligação**, remove o fator dela em Authentication → Users e ela cadastra outro. Nunca atender esse pedido só por mensagem.
- Contas de Vercel, Supabase, GitHub, domínio e e-mail: no nome da empresa, duas pessoas com acesso e verificação em duas etapas.

## Se algo der errado

| Sinal | Primeiro passo |
|---|---|
| Site fora do ar | vercel-status.com; se a culpa for da última publicação, Instant Rollback |
| Preço errado no site | Painel → tirar o pneu do site; conferir o Master; ver Histórico |
| Todos os preços errados | Trocar `ESTOQUE_TOKEN` (para a entrada de listas) e restaurar pelo Histórico ou pela cópia |
| `api/estoque` responde 409 | A lista foi barrada de propósito. Ler o motivo, conferir com a loja, reenviar |
| Chave vazou | Trocar no fornecedor, trocar na Vercel, publicar, olhar o uso |
| Conta invadida | Painel → desligar; Supabase → remover sessões; trocar senha e fator; ver Histórico |
| Dado pessoal exposto | Parar a causa, anotar o que houve e falar com o jurídico: a lei pode exigir aviso à ANPD e às pessoas |

## Todo mês

Conferir o Vigia no GitHub, a data da lista de preços, quem está na Equipe, consumo de Vercel, Supabase e placa, cópia da semana e um pedido completo num celular.

## Testes

```
node ferramentas/servidor.js 8130 &
node testes/pedido.js && node testes/painel.js && node testes/toque.js && node testes/larguras.js
node testes/estoque.js
node testes/velocidade.js
testes/banco/rodar.sh <schema.sql da branch dev/catalogo-pedidos>
```
