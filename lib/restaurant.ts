export const restaurant = {
  id: "sekkosushi",
  name: "Sekko Sushi",
  street: "Av. Rainha Dona Leonor 10",
  postalCode: "2805-009",
  city: "Almada",
  phone: "926 000 009",
  telephone: "+351926000009",
  reservationWidgetUrl: "https://reserve.intelis.pt/sekkosushi",
  hours: [
    { opens: "12:00", closes: "15:00" },
    { opens: "19:00", closes: "23:00" },
  ],
};

export const address = `${restaurant.street}, ${restaurant.postalCode} ${restaurant.city}`;
export const telephoneHref = `tel:${restaurant.telephone}`;
const mapQuery = encodeURIComponent(address);
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

export const links = {
  uber: "https://www.ubereats.com/store/sekko-sushi/I9YbaK4EXAaeSPxhfX4SHQ",
  glovo: "https://kaspi.glovoapp.com/pt/pt/almada/stores/sekko-sushi-amd",
  pedro: "https://www.instagram.com/pedrobarrosopb/",
  guru: "https://pt.restaurantguru.com/Sekko-Almada",
  complaints: "https://www.livroreclamacoes.pt/Inicio/",
  intelis: "https://intelis.pt",
};
