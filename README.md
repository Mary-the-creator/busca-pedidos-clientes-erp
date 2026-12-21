# Busca de pedidos e clientes do ERP no portal

Widgets que consultam pedidos de venda e clientes do ERP sem sair do ServiceNow.

**Área:** Integrações e APIs

![Protótipo](tela.png)

## Problema
Usuários precisavam consultar o ERP separadamente e copiar dados para o chamado.

## Solução
- Busca por nome, documento ou número do pedido
- Filtro pela filial selecionada
- Endereço, inscrição e geolocalização do cliente
- Consulta enviada ao ERP via MID Server

## Como funciona
```mermaid
flowchart LR
  W[Widget] --> S[Scripted REST] --> M[MID Server] --> E[(ERP)]
```

## Tecnologias
Service Portal · Scripted REST API · REST Message · MID Server · SQL

## Neste repositório
- `prototipo.html`: protótipo navegável no navegador (baixe e abra)
- `filtro-seguro.js`: trecho resumido da técnica

> Projeto desenvolvido na Agro Amazônia. Telas recriadas para portfólio no padrão visual do ConectAA, com dados fictícios; trechos de código, quando há, foram reescritos e resumidos e não são o código de produção.
