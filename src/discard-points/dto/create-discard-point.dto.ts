export class CreateDiscardPointDto {
  name: string;
  bairro: string;
  tipoLocal: 'publico' | 'privado';
  categorias: string[];
  latitude: number;
  longitude: number;
}
