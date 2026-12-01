type Photo = {
  file: string;
  alt: { pt: string; en: string };
};

export const spacePhotos: readonly Photo[] = [
  { file: "space-1.png", alt: { pt: "Mesas postas e cadeiras verdes na sala do Sekko Sushi", en: "Set tables and green chairs in the Sekko Sushi dining room" } },
  { file: "space-2.png", alt: { pt: "Caixa de sushi de madeira junto a uma mesa na sala", en: "Wooden sushi box beside a table in the dining room" } },
  { file: "space-3.png", alt: { pt: "Convidada sentada por baixo do mural do Sekko Sushi", en: "Guest seated below the Sekko Sushi mural" } },
  { file: "space-4.png", alt: { pt: "Pormenor de uma mesa com copos e pauzinhos Sekko", en: "Table setting with glasses and Sekko chopsticks" } },
  { file: "space-5.png", alt: { pt: "Mesas com bancos corridos junto a floreiras", en: "Booth seating beside planters in the restaurant" } },
  { file: "space-6.png", alt: { pt: "Letreiro Sekko rodeado de flores", en: "Illuminated Sekko sign framed by flowers" } },
  { file: "space-7.png", alt: { pt: "Empregado a servir uma travessa de sushi variado", en: "Server holding a platter of assorted sushi" } },
  { file: "space-8.png", alt: { pt: "Prato verde, pauzinhos e toalhete Sekko numa mesa", en: "Green plate, chopsticks and a Sekko placemat on a table" } },
];

export const menuPhotos: readonly (readonly Photo[])[] = [
  [
    { file: "nigiri-salmao-braseado.webp", alt: { pt: "Duas peças de nigiri braseado", en: "Two pieces of seared nigiri" } },
    { file: "sashimi-atum.webp", alt: { pt: "Fatias de sashimi sobre gelo numa taça branca", en: "Slices of sashimi over ice in a white bowl" } },
    { file: "sushi-gio-atum.webp", alt: { pt: "Duas peças de sushi com fios finos por cima", en: "Two pieces of sushi topped with fine threads" } },
    { file: "nigiri-robalo.webp", alt: { pt: "Duas peças de nigiri de peixe branco", en: "Two pieces of white fish nigiri" } },
    { file: "hosomaki-salmao.webp", alt: { pt: "Pequenos rolos de sushi alinhados em duas filas", en: "Small sushi rolls arranged in two rows" } },
    { file: "sashimi-salmao.webp", alt: { pt: "Sashimi de salmão servido sobre gelo", en: "Salmon sashimi served over ice" } },
  ],
  [
    { file: "hot-frito-futomaki.webp", alt: { pt: "Rolos de sushi crocantes com cobertura colorida", en: "Crispy sushi rolls with colourful toppings" } },
    { file: "nigiri-salmao-manga.webp", alt: { pt: "Nigiri com salmão e cubos dourados por cima", en: "Salmon nigiri topped with golden cubes" } },
    { file: "lagostim.webp", alt: { pt: "Marisco servido num prato retangular branco", en: "Shellfish served on a rectangular white plate" } },
    { file: "sushi-gio-atum-braseado.webp", alt: { pt: "Duas peças de sushi braseado", en: "Two pieces of seared sushi" } },
    { file: "hosomaki-salmao-frito.webp", alt: { pt: "Quatro rolos crocantes com uma cobertura alaranjada", en: "Four crispy rolls with an orange topping" } },
  ],
];
