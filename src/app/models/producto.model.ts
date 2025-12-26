export interface Servicio {
  titulo: string;
  resumen: string;
  detalle: string;
  puntos: string[];    // bullets de características
  img: string;         // ruta a la imagen del servicio
  mostrarMas: boolean; // controla el "Ver más / Ver menos"
}
