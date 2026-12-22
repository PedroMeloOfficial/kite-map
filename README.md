# Mapa de kite

Mapa 2D de picos de kitesurf no Brasil e em British Columbia. Cada pico mostra:

- **Agora:** previsão de 7 dias, melhor janela do dia, direção do vento e tamanho de kite sugerido.
- **Melhor época:** % de dias velejáveis por mês, com os últimos 4 anos completos.

É um arquivo só, sem instalação e sem chave de API.

## Publicar no GitHub Pages

1. Envie `index.html` e `README.md` para a raiz de um repositório público.
2. Em **Settings > Pages**, escolha **Deploy from a branch**, `main`, pasta `/ (root)`, e salve.
3. Em alguns minutos o site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Adicionar um pico

Abra `index.html`, procure por `const SPOTS` e copie um bloco. Os campos estão explicados no comentário logo acima. O ponto `sea` precisa ficar no mar, senão a leitura pega vento de terra.

## Limites

- O vento vem de modelos com malha de cerca de 9 km. Vento térmico e efeito de montanha aparecem fracos ou não aparecem. Squamish é o caso extremo, por isso usa a temporada informada por fontes locais.
- O tamanho de kite é uma estimativa: `peso (kg) × 2,2 ÷ vento (nós)`.
- As faixas de direção são aproximadas. Confirme as condições e as regras no local.

## Créditos

- Dados de vento: [Open-Meteo.com](https://open-meteo.com/), CC BY 4.0. API gratuita para uso não comercial.
- Mapa: Esri, com dados OpenStreetMap. Biblioteca: Leaflet.
