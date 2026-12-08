// All the copy and links live here so you can edit text without touching layout.
// ⚠️ Descriptive copy is PLACEHOLDER — replace with real EpicMax info.
// Photos are referenced by file name from src/assets/photos (no extension).

export const site = {
  name: 'EpicMax',
  title: 'EpicMax — Padel & Tennis',
  description: 'Canchas de padel y tenis. Reservá tu cancha en EpicMax.',
  tagline: 'Donde el juego se disfruta más.',
  placeName: 'EpicMax Club Deportivo',
  address: 'Av. del Libertador 661, Vicente López, Buenos Aires',
  mapsUrl: 'https://maps.app.goo.gl/hMV8E6zzq4FgR6LJ8',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-34.5283579,-58.470482',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3286.995047227759!2d-58.47305692372575!3d-34.528353453522605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb7000bc55c2b%3A0xc9aadc9ec127569e!2sEpicMax%20Club%20Deportivo!5e0!3m2!1ses!2sar!4v1796758322718!5m2!1ses!2sar',
  instagram: '@epicmax.ok',
  instagramUrl: 'https://www.instagram.com/epicmax.ok',
  // WhatsApp number in international format, digits only
  whatsapp: '5491123533667',
  // Booking site (Wona Sports) — tracking params (utm/fbclid) removed
  bookingUrl: 'https://booking.wonasports.com/profile/EpicMax/97416ac0f58056947e2eb5d5d253d4f2',
};

export const whatsappUrl = (message = 'Hola! Quisiera hacer una consulta.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

const hours = [
  ['Lunes a viernes', '7:30 a 22:30 hs'],
  ['Sábados y domingos', '9 a 22 hs'],
] as [string, string][];

export const heroPhoto = 'padel38';
export const bandPhoto = 'padel39';

export const sports = [
  {
    id: 'padel',
    label: 'Padel',
    kicker: 'Reservá tu cancha de padel',
    title: 'Padel',
    intro:
      'Canchas panorámicas al aire libre, rodeadas de verde. Un lugar pensado para disfrutar cada punto, de día o de noche.',
    features: [
      { title: 'Canchas panorámicas', text: 'Paredes de cristal, césped alrededor e iluminación para jugar a cualquier hora.' },
      { title: 'Clases y clínicas', text: 'Profesores para todos los niveles, clases individuales, grupales y clínicas.' },
      { title: 'Torneos y ligas', text: 'Ligas internas y torneos durante todo el año para que siempre haya partido.' },
    ],
    hours,
    booking: true,
    theme: 'dark',
    gallery: [
      { name: 'padel26', alt: 'Cancha de padel panorámica con pared de cristal bajo cielo azul' },
      { name: 'padel12', alt: 'Profesor de padel con una canasta de pelotas', pos: 'center 25%' },
      { name: 'padel21', alt: 'Pelotas sobre el piso azul de la cancha' },
      { name: 'padel34', alt: 'Red de la cancha con el logo de EpicMax' },
      { name: 'padel37', alt: 'Pasillo entre dos canchas de cristal' },
      { name: 'padel15', alt: 'Jugador ajustando la pala', pos: 'center 30%' },
      { name: 'padel11', alt: 'Jugadora lista para recibir', pos: 'center 30%' },
    ],
  },
  {
    id: 'tennis',
    label: 'Tennis',
    kicker: 'Reservá tu cancha de tenis',
    title: 'Tennis',
    intro:
      'Canchas cuidadas al detalle entre árboles y sol. Para jugar, entrenar y competir, tanto si recién empezás como si no te perdés un sábado.',
    features: [
      { title: 'Canchas cuidadas', text: 'Mantenimiento diario para un bote parejo y un entorno tranquilo para jugar.' },
      { title: 'Escuelita y entrenamiento', text: 'Programas para chicos, adolescentes y adultos, con profesores certificados.' },
      { title: 'Alquiler por hora', text: 'Reservá tu horario en segundos, jugá en singles o dobles, solo o con amigos.' },
    ],
    hours,
    booking: true,
    theme: 'light',
    gallery: [
      { name: 'tennis4', alt: 'Cancha de tenis bajo cielo despejado' },
      { name: 'tennis18', alt: 'Jugador con remera naranja golpeando de revés', pos: 'center 35%' },
      { name: 'tennis12', alt: 'Jugadora sosteniendo la raqueta', pos: 'center 25%' },
      { name: 'tennis21', alt: 'Dos jugadoras descansando en el banco' },
      { name: 'tennis7', alt: 'Profesor en plena práctica', pos: 'center 30%' },
      { name: 'tennis23', alt: 'Detalle de la red de tenis' },
      { name: 'tennis8', alt: 'Profesor con pelotas en la mano', pos: 'center 30%' },
    ],
  },
  {
    id: 'tienda',
    label: 'Tienda',
    kicker: 'Pro shop & bar',
    title: 'Tienda & Bar',
    intro:
      'Palas, indumentaria y accesorios para jugar, y un bar con terraza para quedarse después del partido.',
    features: [
      { title: 'Pro shop', text: 'Palas, raquetas, bolsos e indumentaria para equiparte sin salir del club.' },
      { title: 'Bar y terraza', text: 'Un espacio al aire libre para comer algo, tomar algo y charlar post partido.' },
      { title: 'Todo en un lugar', text: 'Jugás, te equipás y te quedás: todo en el mismo predio.' },
    ],
    hours: [] as [string, string][],
    booking: false,
    theme: 'deep',
    gallery: [
      { name: 'shop12', alt: 'Terraza techada con mesas frente a las canchas' },
      { name: 'shop1', alt: 'Pro shop con indumentaria y mostrador de EpicMax' },
      { name: 'shop6', alt: 'Pared de palas de padel en exhibición' },
      { name: 'shop14', alt: 'Deck con pérgola de madera y mesas' },
      { name: 'shop10', alt: 'Interior del bar con barra y ventanales' },
      { name: 'shop2', alt: 'Palas de padel alineadas en exhibición' },
      { name: 'shop7', alt: 'Bolsos y mochilas deportivas' },
    ],
  },
] as const;
