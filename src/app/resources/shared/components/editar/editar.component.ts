import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { IftaLabelModule } from 'primeng/iftalabel';
import { LittlePokemon } from '../../../../core/interfaces/little.interface';
import { PokemonService } from '../../../../core/services/pokemon.service';
import { ActivatedRoute, Router } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { DropdownModule } from 'primeng/dropdown';
import { DialogModule } from 'primeng/dialog';

@Component({
	selector: 'app-editar',
	imports: [
		CommonModule,
		IftaLabelModule,
		InputTextModule,
		CardModule,
		FormsModule,
		ButtonModule,
		DropdownModule,
		DialogModule,
	],
	templateUrl: './editar.component.html',
	styleUrl: './editar.component.scss',
	encapsulation: ViewEncapsulation.None,
})
export class EditarComponent implements OnInit {
	mensajeDialog: string = '';
	visibleDialog: boolean = false;

	formularioPokemon: any = {
		id: null,
		nombre: '',
		es_evolucion: false,
		tipo: '',
		habilidadesString: '',
		evolucion: '',
		imagen_base64: '',
	};

	constructor(
		private route: ActivatedRoute,
		private router: Router,
		private servicio: PokemonService
	) {}

	ngOnInit(): void {
		const id = Number(this.route.snapshot.paramMap.get('id'));
		this.servicio.getPokemonById(id).subscribe((pokemon) => {
			this.formularioPokemon = {
				...pokemon,
				es_evolucion: String(pokemon.es_evolucion) === 'true',
				habilidadesString: pokemon.habilidades.join(', '),
			};
		});
	}

	onSubmit() {
		const habilidadesArray = this.formularioPokemon.habilidadesString
			.split(',')
			.map((h: string) => h.trim());

		const pokemon: LittlePokemon = {
			id: this.formularioPokemon.id,
			nombre: this.formularioPokemon.nombre,
			es_evolucion: this.formularioPokemon.es_evolucion,
			tipo: this.formularioPokemon.tipo,
			habilidades: habilidadesArray,
			evolucion: this.formularioPokemon.evolucion,
			imagen_base64: this.formularioPokemon.imagen_base64,
		};

		this.servicio.updatePokemon(pokemon.id, pokemon).subscribe(() => {
			this.mensajeDialog = `Pokemon con ID ${pokemon.id} editado`;
			this.visibleDialog = true;
			this.imagenBase64 = '';
		});
	}

	evolucionOptions = [
		{ label: 'Sí', value: true },
		{ label: 'No', value: false },
	];

	volverATabla() {
		this.visibleDialog = false;
		this.router.navigate(['/']);
	}
	cancelarEdicion() {
		this.router.navigate(['/']);
	}

	imagenBase64: string = '';
	nombreArchivoSeleccionado: string = '';

	onFileSelected(event: Event) {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files[0]) {
			const file = input.files[0];
			this.nombreArchivoSeleccionado = file.name;
			const reader = new FileReader();

			reader.onload = (e) => {
				this.imagenBase64 = reader.result as string;
				this.formularioPokemon.imagen_base64 = this.imagenBase64;
				console.log('Base64 de la imagen:', this.imagenBase64);
			};

			reader.readAsDataURL(file);
		}
	}
}
