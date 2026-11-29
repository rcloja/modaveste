# ModaVeste

MVP de produção visual para lojas de roupas. O projeto combina uma landing page pública com um estúdio protegido para organizar modelos, peças e lotes.

## O que funciona

- catálogo inicial com seis modelos brasileiros: fitness feminino e masculino, plus size feminino e masculino e moda madura feminina e masculina;
- cadastro de modelos adultos, juvenis e infantis, com confirmação obrigatória de autorização de imagem e opção de exclusividade por loja;
- catálogo de peças com duas flat lays fitness de demonstração;
- fila persistente SQLite para lotes de até 60 saídas;
- cenários de estúdio, praia, campo, cidade e ambiente interno, além de foto do ambiente próprio por lote;
- formatos para Instagram, Stories/WhatsApp, Shopee/Mercado Livre e catálogo;
- logotipo opcional por lote;
- acesso ao estúdio por código protegido em arquivo fora da imagem;
- produção via `gpt-image-2.6-flare`, com uma geração por peça e pose reutilizada nos formatos escolhidos;
- remoção pública de fundo com dez cortesias diárias por origem e processamento local privado;
- contato comercial público em `comercial@modaveste.com`.

## Motores

O worker de produção usa exclusivamente `gpt-image-2.6-flare`. A credencial é montada por arquivo protegido e não entra na imagem. Tempos, tokens e custo estimado ficam registrados em `generation_usage`.

A remoção de fundo usa uma API privada autenticada, de concorrência única e acessível à VPS somente pelo túnel SSH. O navegador nunca recebe a credencial privada. A cota pública fica em `background_usage`; uma sessão já autenticada no estúdio não consome a cortesia pública.

## Estrutura

- `server.py`: aplicação Flask, autenticação, API, SQLite e worker;
- `index.html`, `styles.css`, `app.js`: landing page;
- `templates/` e `static/`: estúdio piloto;
- `assets/`: imagens originais geradas para o projeto;
- `ops/`: contêiner, Compose, provisionamento e código de acesso;
- `test_app.py` e `test_contract.py`: contratos do MVP.

## Validação local

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
PYTHONDONTWRITEBYTECODE=1 .venv/bin/python -m unittest -v test_contract.py test_app.py
node --check static/studio.js
docker compose -f ops/compose.yml config -q
```