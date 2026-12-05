# Fronteira Paintball Clube - site com admin

## Colocar no ar (Vercel)
1. Suba esta pasta para um repositorio no GitHub e importe na Vercel (Add New > Project).
2. No projeto, aba **Storage**: conecte **Upstash Redis** (guarda os textos, precos, cores) e **Blob** (guarda fotos e videos).
3. Em **Settings > Environment Variables** crie `ADMIN_PASSWORD` com a senha do admin (e, se quiser, `ADMIN_SECRET` com um texto aleatorio longo).
4. Faca o Deploy. O site fica em `/` e o admin em `/admin`.

Alteracoes salvas no admin aparecem no site na hora (a pagina e gerada a cada acesso).

## Agenda
No `/admin`, secao **Agenda**: escolha a data e toque no horario para marca-lo como ocupado (ou marque o dia todo como lotado). O cliente deixa de ver esses horarios e, se nao sobrar nenhum, ve "Dia lotado".
