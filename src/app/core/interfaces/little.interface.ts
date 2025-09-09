export interface LittlePokemon {
	id: number;
	nombre: string;
	es_evolucion: boolean;
	tipo: string[];
	habilidades: string[];
	evolucion: string;
	imagen_base64: string;
  }
  export interface LittlePokemonAmpliada{
	id: number;
	nombre: string;
	es_evolucion: boolean;
	tipo: string[];
	habilidades: string[];
	evolucion: string;
	src:string;
	alt: string;
	credit:string;
	locations: Location[];
	tiposImg:string[];
	imagen_base64: string;
  }
  export interface ResponseA {
	pokemons: LittlePokemon[];
  }
  export interface Location{
	lat:number;
	lng:number;
  }