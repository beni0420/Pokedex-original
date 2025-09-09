import { CommonModule } from '@angular/common';
import {
	Component,
	Input,
  CUSTOM_ELEMENTS_SCHEMA,
	OnChanges,
	SimpleChanges,
	ViewChild,
} from '@angular/core';
import {
	GoogleMap,
	GoogleMapsModule,
	MapInfoWindow,
	MapMarker,
} from '@angular/google-maps';
import { LittlePokemonAmpliada } from '../../../../core/interfaces/little.interface';
import { ThreeDComponent } from '../three-d/three-d.component';
import { TagModule } from 'primeng/tag';

@Component({
	selector: 'app-mapa-todos',
	imports: [CommonModule, GoogleMapsModule, TagModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: './mapa-todos.component.html',
	styleUrl: './mapa-todos.component.scss',
})
export class MapaTodosComponent implements OnChanges {
	@Input() pokemons: LittlePokemonAmpliada[] = [];

	@ViewChild(MapInfoWindow) infoWindow!: MapInfoWindow;
	@ViewChild(GoogleMap) map!: GoogleMap;

	selectedPokemon: any = null;
	markers: any[] = [];
	center = { lat: 0, lng: 0 };
	zoom = 2;

	ngOnChanges(changes: SimpleChanges) {
		if (changes['pokemons'] && this.pokemons && this.pokemons.length > 0) {
			this.markers = this.pokemons.map((pokemon) => ({
				position: pokemon.locations[0],
				title: pokemon.nombre,
				info: pokemon,
			}));
			this.fitMapToMarkers();
		}
	}

	fitMapToMarkers() {
		if (!this.map || !this.markers.length) return;
		const bounds = new google.maps.LatLngBounds();
		this.markers.forEach((marker) => bounds.extend(marker.position));
		this.map.googleMap?.fitBounds(bounds);
	}

	onMarkerClick(marker: any, markerRef: MapMarker) {
		this.selectedPokemon = marker.info;
		this.infoWindow.open(markerRef);
	}
}
