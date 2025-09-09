import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { PokemonService } from '../../../../core/services/pokemon.service';
import {
	LittlePokemon,
	LittlePokemonAmpliada,
} from '../../../../core/interfaces/little.interface';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { FormsModule, NgForm } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { IftaLabel } from 'primeng/iftalabel';
import { DialogModule } from 'primeng/dialog';
import { RouterLink } from '@angular/router';
import { DropdownModule } from 'primeng/dropdown';
import { PaginatorModule } from 'primeng/paginator';
import { ThreeDComponent } from '../three-d/three-d.component';
import { MapComponent } from '../map/map.component';
import { MapaTodosComponent } from '../mapa-todos/mapa-todos.component';

@Component({
	selector: 'app-tabla-pokemon',
	standalone: true,
	imports: [
		CommonModule,
		CardModule,
		TableModule,
		ButtonModule,
		TagModule,
		FormsModule,
		InputTextModule,
		DialogModule,
		RouterLink,
		DropdownModule,
		IftaLabel,
		PaginatorModule,
		ThreeDComponent,
		MapComponent,
		MapaTodosComponent,
	],
	templateUrl: './tabla-pokemon.component.html',
	styleUrls: ['./tabla-pokemon.component.scss'],
	encapsulation: ViewEncapsulation.None,
})
export class TablaPokemonComponent implements OnInit {
	@ViewChild('pokemonFormulario') pokemonFormulario!: NgForm;
	pokemons: LittlePokemon[] = [];

	mensajeDialog: string = '';
	visibleDialog: boolean = false;

	mostrarDialogo(mensaje: string) {
		this.mensajeDialog = mensaje;
		this.visibleDialog = true;
	}

	first = 0;

	rows = 10;

	constructor(private servicio: PokemonService) {}

	ngOnInit(): void {
		this.cargarPokemons();
	}

	cargarPokemons(): void {
		this.servicio.getPokemons().subscribe({
			next: (response) => {
				this.pokemons = response.pokemons;
				this.onFiltroChange();
				console.log(this.pokemons);
			},
		});
	}

	evolucionOptions = [
		{ label: 'Selecciona...', value: '' },
		{ label: 'Sí', value: true },
		{ label: 'No', value: false },
	];

	formularioPokemon: any = {
		id: null,
		nombre: '',
		es_evolucion: '',
		tipo: '',
		habilidadesString: '',
		evolucion: '',
		imagen_base64: '',
	};

	modoEditar: boolean = false;

	onSubmit() {
		if (!this.imagenBase64) {
			alert('Debes seleccionar una imagen');
			return;
		}
		const habilidadesArray = this.formularioPokemon.habilidadesString
			.split(',')
			.map((h: string) => h.trim());

		const pokemonData: any = {
			nombre: this.formularioPokemon.nombre,
			es_evolucion: this.formularioPokemon.es_evolucion,
			tipo: this.formularioPokemon.tipo,
			habilidades: habilidadesArray,
			evolucion: this.formularioPokemon.evolucion,
			imagen_base64: this.formularioPokemon.imagen_base64,
		};
		this.servicio.addPokemon(pokemonData).subscribe((nuevoPokemon) => {
			this.cargarPokemons();
			this.visibleAniadir = false;
			this.mostrarDialogo(`Pokemon con ID ${nuevoPokemon.id} creado`);
			this.imagenBase64 = '';
		});
	}

	cancelarAniadir() {
		this.resetForm();
		if (this.pokemonFormulario) {
			this.pokemonFormulario.resetForm();
		}
		this.visibleAniadir = false;
	}

	deletePokemon(id: number) {
		if (confirm('¿Estás seguro de que quieres eliminar este Pokémon?')) {
			this.servicio.deletePokemon(id).subscribe(() => {
				this.cargarPokemons();
				this.mostrarDialogo(`Pokémon con ID ${id} eliminado`);
			});
		}
	}

	resetForm() {
		this.formularioPokemon = {
			id: null,
			nombre: '',
			es_evolucion: '',
			tipo: '',
			habilidadesString: '',
			evolucion: '',
			imagen_base64: '',
		};
		this.imagenBase64 = '';
		this.modoEditar = false;
	}

	visibleAniadir: boolean = false;

	showDialogAniadir() {
		this.resetForm();
		this.modoEditar = false;
		this.visibleAniadir = true;
	}

	imagenBase64: string = '';

	onFileSelected(event: Event) {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files[0]) {
			const file = input.files[0];
			const reader = new FileReader();

			reader.onload = (e) => {
				this.imagenBase64 = reader.result as string;
				this.formularioPokemon.imagen_base64 = this.imagenBase64;
				console.log('Base64 de la imagen:', this.imagenBase64);
			};

			reader.readAsDataURL(file);
		}
	}

	pokemonsFiltrados: LittlePokemon[] = [];

	filtroEvolucion: boolean | null = null;
	filtroTipo: string | null = null;
	filtroHabilidad: string = '';
	filtroNombre: string = '';

	onFiltroChange() {
		this.pokemonsFiltrados = this.pokemons.filter((pokemon) => {
			const coincideEvolucion =
				this.filtroEvolucion === null ||
				pokemon.es_evolucion === this.filtroEvolucion;
			const coincideTipo =
				this.filtroTipo === null ||
				(Array.isArray(pokemon.tipo) &&
					pokemon.tipo.some(
						(tipo) =>
							tipo.toLowerCase() ===
							this.filtroTipo?.toLowerCase()
					));
			const coincideHabilidad =
				!this.filtroHabilidad ||
				(pokemon.habilidades &&
					pokemon.habilidades.some((habilidad: string) =>
						habilidad
							.toLowerCase()
							.includes(this.filtroHabilidad.toLowerCase())
					));
			const coincideNombre =
				!this.filtroNombre ||
				(pokemon.nombre &&
					pokemon.nombre
						.toLowerCase()
						.includes(this.filtroNombre.toLowerCase()));
			return (
				coincideEvolucion &&
				coincideTipo &&
				coincideHabilidad &&
				coincideNombre
			);
		});
	}

	tiposPokemon = [
		{ label: 'Todos', value: null },
		{ label: 'Normal', value: 'Normal' },
		{ label: 'Volador', value: 'Volador' },
		{ label: 'Bicho', value: 'Bicho' },
		{ label: 'Veneno', value: 'Veneno' },
		{ label: 'Fuego', value: 'Fuego' },
		{ label: 'Agua', value: 'Agua' },
		{ label: 'Planta', value: 'Planta' },
		{ label: 'Hada', value: 'Hada' },
		{ label: 'Tierra', value: 'Tierra' },
		{ label: 'Eléctrico', value: 'Eléctrico' },
	];

	next() {
		this.first = this.first + this.rows;
	}

	prev() {
		this.first = this.first - this.rows;
	}

	reset() {
		this.first = 0;
	}

	pageChange(event: any) {
		this.first = event.first;
		this.rows = event.rows;
	}

	isLastPage(): boolean {
		return this.pokemons
			? this.first + this.rows >= this.pokemons.length
			: true;
	}

	isFirstPage(): boolean {
		return this.pokemons ? this.first === 0 : true;
	}

	//***************FILTROS**************

	mostrarFiltros: boolean = false;

	toggleFiltros() {
		this.mostrarFiltros = !this.mostrarFiltros;
	}

	limpiarFiltros() {
		this.filtroNombre = '';
		this.filtroEvolucion = null;
		this.filtroTipo = null;
		this.filtroHabilidad = '';
		this.onFiltroChange();
	}

	//**********3D Y MAPAS***************

	displayDialog3dYMap = false;
	selectedPokemon3dYMap: LittlePokemonAmpliada | null = null;

	showDialog3dYMap(pokemon: LittlePokemon) {
		this.servicio
			.getPokemonAmpliadoById(pokemon.id)
			.subscribe((pokemonAmpliado) => {
				this.selectedPokemon3dYMap = pokemonAmpliado;
				this.displayDialog3dYMap = true;
			});
	}

	onDialog3dYMapClose() {
		this.selectedPokemon3dYMap = null;
		this.displayDialog3dYMap = false;
	}

	//***************mapa grande********************

	displayMapa: boolean = false;
	selectedPokemonMapa: LittlePokemonAmpliada[] = [];

	showMap() {
		const ids=this.pokemonsFiltrados.map(p=>p.id);
		this.servicio.getPokemonsAmpliadosByIds(ids).subscribe((ampliados)=>{
			this.selectedPokemonMapa=ampliados;
			this.displayMapa=true;
		});
	}
}
