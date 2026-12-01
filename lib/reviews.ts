import type { Locale } from "@/lib/locale";

type Review = { firstName: string; rating: number; quote: Record<Locale, string> };

export const reviews: readonly Review[] = [
  {
    firstName: "Irina",
    rating: 5,
    quote: {
      en: "Very-very fresh and delicious fish, fast and friendly service.",
      pt: "Peixe muito, muito fresco e delicioso, atendimento rápido e simpático.",
    },
  },
  {
    firstName: "Bhawani",
    rating: 5,
    quote: {
      en: "No words to express how delicious and how good the food was. Really enjoyed service and atmosphere. Will be there soon again.",
      pt: "Não há palavras para descrever como a comida era boa e deliciosa. Gostei muito do atendimento e do ambiente. Voltarei em breve.",
    },
  },
  {
    firstName: "Prativa",
    rating: 5,
    quote: {
      en: "Fress, hygenic, quality susi with family friendly environment. Best service with proper costumer care.",
      pt: "Sushi fresco, higiénico e de qualidade, num ambiente familiar. Excelente serviço, com atenção ao cliente.",
    },
  },
  {
    firstName: "Mariana",
    rating: 5,
    quote: {
      en: "The best sushi on the south bank, perfect service and very tasty food. The atmosphere is very calm and the food is served super fast.",
      pt: "O melhor sushi da Margem Sul, com um serviço impecável e comida muito saborosa. O ambiente é muito calmo e a comida é servida super rápido.",
    },
  },
  {
    firstName: "Sidónio",
    rating: 5,
    quote: {
      en: "Delicious food, beautifully presented, super fast service... we ordered at the table via a tablet and within seconds... the food was on the table – amazing!",
      pt: "Comida deliciosa, muito bem apresentada e serviço super rápido... Pedimos à mesa através de um tablet e, em segundos, a comida estava na mesa. Incrível!",
    },
  },
  {
    firstName: "David",
    rating: 5,
    quote: {
      en: "A great experience, super fast, well-prepared food and great taste.",
      pt: "Uma ótima experiência, com serviço super rápido e comida bem preparada e muito saborosa.",
    },
  },
];
