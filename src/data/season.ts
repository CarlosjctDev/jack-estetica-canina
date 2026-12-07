export type Season =
  | "dogDay"
  | "friendship"
  | "animalDay"
  | "velitas"
  | "christmas"
  | "newYear"
  | "halloween"
  | "carnival"
  | "neutral";

export const forcedSeason: Season | null = null;

export interface SeasonCopy {
  etiqueta: string;
  edicion: string;
  obsequioTitulo: string;
  obsequioDetalle: string;
  servicioTitulo: string;
  servicioDescripcion: string;
  introduccion: string;
  serviciosDetalle: string;
  cierre: string;
  pie: string;
  themeColor: string;
}

export const copyBySeason: Record<Season, SeasonCopy> = {
  dogDay: {
    etiqueta: "Día Mundial del Perro · perros de todas las razas",
    edicion: "Edición Día del Perro",
    obsequioTitulo: "Obsequio para tu mejor amigo",
    obsequioDetalle: "Lazos · pañoletas · huesos",
    servicioTitulo: "Detalle canino",
    servicioDescripcion: "Lazo, pañoleta o accesorio canino con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Este Día del Perro, llevamos un detalle para tu mejor amigo hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, accesorios caninos hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad del obsequio canino.",
    pie: "Hecho con calma, cariño y patas felices",
    themeColor: "#f5e3c8",
  },
  friendship: {
    etiqueta: "Amor y Amistad · perros de todas las razas",
    edicion: "Edición Amor y Amistad",
    obsequioTitulo: "Detalle de amistad",
    obsequioDetalle: "Lazos · corazones · tarjetas",
    servicioTitulo: "Look de amistad",
    servicioDescripcion: "Lazo, pañoleta o accesorio con corazones con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Este Amor y Amistad, llevamos un detalle para compartir hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, accesorios de amor y amistad hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad del detalle de amistad.",
    pie: "Hecho con calma, cariño y buena compañía",
    themeColor: "#fde7ee",
  },
  animalDay: {
    etiqueta: "Día Mundial de los Animales · perros de todas las razas",
    edicion: "Edición Día de los Animales",
    obsequioTitulo: "Detalle animal",
    obsequioDetalle: "Lazos · huellas · hojas",
    servicioTitulo: "Look animal",
    servicioDescripcion: "Lazo, pañoleta o accesorio con huellas con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Este Día Mundial de los Animales, llevamos un detalle especial hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, accesorios con huellas y hojas hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad del detalle animal.",
    pie: "Hecho con calma, cariño y respeto por los animales",
    themeColor: "#e4f1e3",
  },
  velitas: {
    etiqueta: "Día de las Velitas · perros de todas las razas",
    edicion: "Edición Velitas",
    obsequioTitulo: "Detalle luminoso",
    obsequioDetalle: "Lazos · velitas · luces",
    servicioTitulo: "Look de velitas",
    servicioDescripcion: "Lazo, pañoleta o accesorio luminoso con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Este Día de las Velitas, llevamos un detalle con luz hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, accesorios luminosos hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad del detalle luminoso.",
    pie: "Hecho con calma, cariño y luz de velitas",
    themeColor: "#fff2cf",
  },
  newYear: {
    etiqueta: "Año nuevo · perros de todas las razas",
    edicion: "Edición Año nuevo",
    obsequioTitulo: "Detalle de año nuevo",
    obsequioDetalle: "Lazos · brillo · campanitas",
    servicioTitulo: "Look de año nuevo",
    servicioDescripcion: "Lazo, pañoleta o accesorio con brillo con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Este año nuevo, llevamos un detalle para empezar con alegría hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, accesorios de año nuevo hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad del detalle de año nuevo.",
    pie: "Hecho con calma, cariño y nuevos comienzos",
    themeColor: "#eaf0ff",
  },
  christmas: {
    etiqueta: "Navidad · perros de todas las razas",
    edicion: "Edición navideña",
    obsequioTitulo: "Obsequio navideño",
    obsequioDetalle: "Lazos · corbatas · pañoletas",
    servicioTitulo: "Detalle navideño",
    servicioDescripcion: "Lazo, corbata o pañoleta de regalo con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Esta Navidad, llevamos un obsequio hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, lazos, corbatas o pañoletas hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad de tu obsequio navideño.",
    pie: "Hecho con calma, cariño y espíritu navideño",
    themeColor: "#dcebd8",
  },
  halloween: {
    etiqueta: "Halloween · perros de todas las razas",
    edicion: "Edición Halloween",
    obsequioTitulo: "Sorpresa de Halloween",
    obsequioDetalle: "Lazos naranjas · pañoletas · calabazas",
    servicioTitulo: "Look de Halloween",
    servicioDescripcion: "Lazo, pañoleta o accesorio de temporada con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Este Halloween, llevamos una sorpresa de temporada hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, accesorios de Halloween hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad de tu sorpresa de Halloween.",
    pie: "Hecho con calma, cariño y un toque de Halloween",
    themeColor: "#f6efe6",
  },
  carnival: {
    etiqueta: "Carnaval · perros de todas las razas",
    edicion: "Edición carnaval",
    obsequioTitulo: "Detalle de carnaval",
    obsequioDetalle: "Lazos · plumas · colores",
    servicioTitulo: "Look de carnaval",
    servicioDescripcion: "Lazo, pañoleta o accesorio colorido con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Este Carnaval, llevamos un detalle colorido hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, accesorios de carnaval hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad de tu detalle de carnaval.",
    pie: "Hecho con calma, cariño y color de carnaval",
    themeColor: "#142334",
  },
  neutral: {
    etiqueta: "Estética canina · perros de todas las razas",
    edicion: "Edición de temporada",
    obsequioTitulo: "Detalle de cortesía",
    obsequioDetalle: "Lazos · corbatas · pañoletas",
    servicioTitulo: "Detalle de cortesía",
    servicioDescripcion: "Lazo, corbata o pañoleta de regalo con tu servicio, hasta agotar disponibilidad.",
    introduccion: "Con cada servicio llevamos un detalle de cortesía hasta agotar disponibilidad.",
    serviciosDetalle: "Y de regalo, lazos, corbatas o pañoletas hasta agotar disponibilidad.",
    cierre: "Consulta también la disponibilidad del detalle de cortesía.",
    pie: "Hecho con calma, cariño y atención al detalle",
    themeColor: "#eaf3e8",
  },
};

const RANGO_DOG_DAY = { inicio: 826, fin: 826 };
const RANGO_ANIMAL_DAY = { inicio: 1004, fin: 1004 };
const RANGO_HALLOWEEN = { inicio: 1024, fin: 1102 };
const RANGO_VELITAS = { inicio: 1201, fin: 1208 };
const RANGO_CHRISTMAS = { inicio: 1209, fin: 1225 };
const RANGO_NEW_YEAR = { inicio: 1226, fin: 106 };

function enRango(mmdd: number, inicio: number, fin: number): boolean {
  return inicio <= fin ? mmdd >= inicio && mmdd <= fin : mmdd >= inicio || mmdd <= fin;
}

function domingoDePascua(anio: number): Date {
  const a = anio % 19;
  const b = Math.floor(anio / 100);
  const c = anio % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mes = Math.floor((h + l - 7 * m + 114) / 31);
  const dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(anio, mes - 1, dia));
}

function mmdd(fecha: Date): number {
  return (fecha.getUTCMonth() + 1) * 100 + fecha.getUTCDate();
}

function thirdSaturdayOfSeptember(anio: number): number {
  const primero = new Date(Date.UTC(anio, 8, 1));
  return 15 + ((6 - primero.getUTCDay() + 7) % 7);
}

function rangoCarnival(anio: number): { inicio: number; fin: number } {
  const pascua = domingoDePascua(anio);
  return {
    inicio: mmdd(new Date(pascua.getTime() - 50 * 86_400_000)),
    fin: mmdd(new Date(pascua.getTime() - 47 * 86_400_000)),
  };
}

export function resolveSeason(fecha: Date = new Date()): Season {
  const bogota = new Date(fecha.getTime() - 5 * 3_600_000);
  const anio = bogota.getUTCFullYear();
  const dia = mmdd(bogota);
  const friendship = 900 + thirdSaturdayOfSeptember(anio);

  if (enRango(dia, RANGO_VELITAS.inicio, RANGO_VELITAS.fin)) return "velitas";
  if (enRango(dia, RANGO_CHRISTMAS.inicio, RANGO_CHRISTMAS.fin)) return "christmas";
  if (enRango(dia, RANGO_NEW_YEAR.inicio, RANGO_NEW_YEAR.fin)) return "newYear";
  if (enRango(dia, RANGO_HALLOWEEN.inicio, RANGO_HALLOWEEN.fin)) return "halloween";
  if (enRango(dia, RANGO_ANIMAL_DAY.inicio, RANGO_ANIMAL_DAY.fin)) return "animalDay";
  if (dia === friendship) return "friendship";
  if (enRango(dia, RANGO_DOG_DAY.inicio, RANGO_DOG_DAY.fin)) return "dogDay";

  const carnival = rangoCarnival(anio);
  if (enRango(dia, carnival.inicio, carnival.fin)) return "carnival";

  return "neutral";
}

export const season: Season = forcedSeason ?? resolveSeason();
export const copia: SeasonCopy = copyBySeason[season];
