# Atividade Ponderada - Docker

Este repositório contém um website de currículo que apresenta informações profissionais, experiência e contatos em formato web, pensado para ser exibido como um portfólio/currículo online.

Instruções para rodar com Docker:

1) Usando docker compose (recomendado, a partir do diretório do projeto):

```bash
docker compose up --build -d
```

Para parar e remover os containers:

```bash
docker compose down
```

2) Usando Docker direto (se preferir construir e rodar a imagem manualmente):

```bash
docker build -t curriculum-site .
docker run --rm -p 80:80 curriculum-site
```

