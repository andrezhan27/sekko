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
];

export const platterPhotos: readonly Photo[] = [
  { file: "space-7.png", alt: { pt: "Empregado a servir uma travessa de sushi variado", en: "Server holding a platter of assorted sushi" } },
  { file: "sushi-platter-flowers.webp", alt: { pt: "Travessa de sushi e sashimi decorada com flores e folhas", en: "Sushi and sashimi platter arranged with flowers and leaves" } },
  { file: "sushi-platter-gold.webp", alt: { pt: "Travessa dourada de sushi com flores e folhagem", en: "Gold sushi platter decorated with flowers and foliage" } },
  { file: "sashimi-bowl-blue.webp", alt: { pt: "Taça de sashimi com folhas altas e um enfeite azul", en: "Sashimi bowl with tall leaves and a blue decoration" } },
];

export const menuPhotos: readonly (readonly Photo[])[] = [
  [
    { file: "nigiri-salmon.webp", alt: { pt: "Dois nigiris de salmão sobre uma folha verde", en: "Two salmon nigiri on a green leaf" } },
    { file: "tuna-sashimi.webp", alt: { pt: "Sashimi de atum servido sobre gelo com uma flor amarela", en: "Tuna sashimi over ice with a yellow flower" } },
    { file: "salmon-sushi-flower.webp", alt: { pt: "Duas peças de sushi envoltas em salmão com uma flor comestível", en: "Two salmon-wrapped sushi pieces with an edible flower" } },
    { file: "nori-sushi.webp", alt: { pt: "Sushi envolto em alga nori com cobertura alaranjada", en: "Nori-wrapped sushi with an orange topping" } },
    { file: "salmon-sashimi.webp", alt: { pt: "Fatias de salmão sobre gelo com folhas verdes", en: "Salmon sashimi over ice with green leaves" } },
    { file: "tartare-yellow-flower.webp", alt: { pt: "Tártaro vermelho com pétalas amarelas num prato branco", en: "Red tartare with yellow petals on a white plate" } },
    { file: "salmon-sushi-sprouts.webp", alt: { pt: "Duas peças de sushi envoltas em salmão com rebentos", en: "Two salmon-wrapped sushi pieces topped with sprouts" } },
    { file: "tartare-orange-flower.webp", alt: { pt: "Tártaro alaranjado com pétalas num prato redondo", en: "Orange tartare topped with petals on a round plate" } },
    { file: "tartare-diced-topping.webp", alt: { pt: "Tártaro alaranjado com cubos claros por cima", en: "Orange tartare topped with pale cubes" } },
  ],
  [
    { file: "sushi-rolls-crispy-topping.webp", alt: { pt: "Rolos de sushi com cobertura crocante e rebentos", en: "Sushi rolls topped with crispy flakes and sprouts" } },
    { file: "grilled-prawns.webp", alt: { pt: "Camarões grelhados num prato branco retangular", en: "Grilled prawns on a rectangular white plate" } },
    { file: "crispy-sushi-cups.webp", alt: { pt: "Duas cestinhas crocantes com recheio e flores", en: "Two filled crispy cups with flowers" } },
    { file: "crispy-shrimp.webp", alt: { pt: "Camarão crocante servido num prato fundo branco", en: "Crispy shrimp served in a shallow white bowl" } },
    { file: "sushi-rolls-orange-topping.webp", alt: { pt: "Quatro rolos de sushi com cobertura alaranjada", en: "Four sushi rolls with an orange topping" } },
    { file: "golden-crisps.webp", alt: { pt: "Cascas douradas e crocantes recheadas", en: "Filled golden crispy shells" } },
    { file: "prawns-vegetables.webp", alt: { pt: "Camarão com legumes num prato fundo branco", en: "Prawns with vegetables in a shallow white bowl" } },
    { file: "pink-sushi-rolls.webp", alt: { pt: "Quatro rolos de sushi cor-de-rosa alinhados num prato branco", en: "Four pink sushi rolls lined up on a white plate" } },
    { file: "crispy-upright-rolls.webp", alt: { pt: "Peças crocantes recheadas servidas de pé num prato branco", en: "Filled crispy pieces standing upright on a white plate" } },
  ],
];
