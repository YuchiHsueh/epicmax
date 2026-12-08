// All the copy and links live here so you can edit text without touching layout.
// ⚠️ Everything below is PLACEHOLDER copy — replace with real EpicMax info.

export const site = {
  name: 'EpicMax',
  title: 'EpicMax — Padel & Tennis',
  description: 'Canchas de padel y tenis. Reservá tu cancha en EpicMax.',
  tagline: 'Donde el juego se disfruta más.',
  address: 'Dirección a confirmar',
  instagram: '@epicmax.ok',
  instagramUrl: 'https://www.instagram.com/epicmax.ok',
  // WhatsApp number in international format, digits only
  whatsapp: '5491123533667',
  // Booking site (Wona Sports) — tracking params (utm/fbclid) removed
  bookingUrl: 'https://booking.wonasports.com/profile/EpicMax/97416ac0f58056947e2eb5d5d253d4f2',
};

export const whatsappUrl = (message = 'Hola! Quisiera hacer una consulta.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const sports = [
  {
    id: 'padel',
    label: 'Padel',
    kicker: 'Reservá tu cancha de padel',
    title: 'Padel',
    intro:
      'Una experiencia premium de padel. Canchas de primer nivel, buena luz y un ambiente pensado para disfrutar cada punto.',
    features: [
      { title: 'Canchas panorámicas', text: 'Canchas de cristal con superficie profesional y iluminación LED para jugar a cualquier hora.' },
      { title: 'Clases y clínicas', text: 'Profesores para todos los niveles, clases individuales, grupales y clínicas.' },
      { title: 'Torneos y ligas', text: 'Ligas internas y torneos durante todo el año para que siempre haya partido.' },
    ],
    hours: [
      ['Lunes a viernes', '7:30 a 22:30 hs'],
      ['Sábados y domingos', '9 a 22 hs'],
    ],
    theme: 'dark',
  },
  {
    id: 'tennis',
    label: 'Tennis',
    kicker: 'Reservá tu cancha de tenis',
    title: 'Tennis',
    intro:
      'Canchas cuidadas al detalle para jugar, entrenar y competir. Para quienes recién empiezan y para quienes no se pierden un sábado.',
    features: [
      { title: 'Canchas de polvo de ladrillo', text: 'Superficie mantenida a diario para un bote parejo y cómodo para las articulaciones.' },
      { title: 'Escuelita y entrenamiento', text: 'Programas para chicos, adolescentes y adultos, con profesores certificados.' },
      { title: 'Alquiler por hora', text: 'Reservá tu horario en segundos, jugá en singles o dobles, solo o con amigos.' },
    ],
    hours: [
      ['Lunes a viernes', '7:30 a 22:30 hs'],
      ['Sábados y domingos', '9 a 22 hs'],
    ],
    theme: 'light',
  },
] as const;
