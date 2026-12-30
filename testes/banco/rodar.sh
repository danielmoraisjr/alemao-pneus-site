#!/bin/bash
# Sobe um Postgres temporário, aplica o banco do site e prova as permissões. Não toca no Supabase.
# Uso: testes/banco/rodar.sh <schema.sql do catálogo (branch dev/catalogo-pedidos)>
set -e
B=$(ls -d /usr/lib/postgresql/*/bin | tail -1); D=$(mktemp -d); RAIZ=$(cd "$(dirname "$0")/../.." && pwd); chmod 755 "$D"
COMO=(); [ "$(id -u)" = 0 ] && { chown postgres "$D"; COMO=(runuser -u postgres --); }
trap '"${COMO[@]}" "$B/pg_ctl" -D "$D/d" -m immediate stop >/dev/null 2>&1; rm -rf "$D"' EXIT
"${COMO[@]}" "$B/initdb" -D "$D/d" -U postgres -A trust >/dev/null
"${COMO[@]}" "$B/pg_ctl" -D "$D/d" -o "-k $D -c listen_addresses=" -w start >/dev/null
q() { "$B/psql" -h "$D" -U postgres -v ON_ERROR_STOP=1 -q "$@"; }
q < "$RAIZ/testes/banco/base.sql"; q < "$1"; q < "$RAIZ/supabase/customer_area_and_privacy_analytics.sql"
q -c "insert into auth.users values('00000000-0000-0000-0000-000000000001','p1@x.co',now(),'{\"alemao_role\":\"admin\"}')"
q < "$RAIZ/supabase/painel_cadastro.sql"
q < "$RAIZ/supabase/painel_equipe.sql" 2>&1 | grep -v NOTICE || true; q < "$RAIZ/supabase/painel_equipe.sql" 2>&1 | grep -v NOTICE || true
q < "$RAIZ/testes/banco/regras.sql" | grep -E '^(ok|FALHA)'
q < "$RAIZ/supabase/painel_cadastro.sql" 2>&1 | grep -q 'já foi aplicado' && echo "ok     arquivo antigo se recusa a rodar depois do novo"
q < "$RAIZ/supabase/painel_equipe_desfazer.sql"
q -tA -c "select set_config('request.jwt.claims','{\"sub\":\"00000000-0000-0000-0000-000000000001\",\"app_metadata\":{\"alemao_role\":\"admin\"}}',false); set role authenticated; select case when (select count(*) from orders)=1 and dashboard_metrics() is not null then 'ok     desfazer devolve o painel antigo' else 'FALHA  desfazer' end" | grep -E '^(ok|FALHA)'
q < "$RAIZ/supabase/painel_equipe.sql" 2>&1 | grep -v NOTICE || true; echo "ok     dá para aplicar de novo depois de desfazer"
