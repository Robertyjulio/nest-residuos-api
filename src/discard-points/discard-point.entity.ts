export class DiscardPoint {
  id: number;
  name: string;
  bairro: string;
  tipoLocal: 'publico' | 'privado';
  categorias: string[];
  latitude: number;
  longitude: number;
}
