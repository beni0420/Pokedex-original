import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { GoogleMap, GoogleMapsModule, MapInfoWindow, MapMarker } from '@angular/google-maps';
import {
	LittlePokemon,
	LittlePokemonAmpliada,
} from '../../../../core/interfaces/little.interface';
import { CardModule } from 'primeng/card';

@Component({
	selector: 'app-map',
	imports: [GoogleMapsModule, CommonModule, CardModule],
	templateUrl: './map.component.html',
	styleUrl: './map.component.scss',
})
export class MapComponent implements OnChanges {
	@Input() pokemon!: LittlePokemonAmpliada;
	@ViewChild(MapInfoWindow) infoWindow!: MapInfoWindow;

	center!: google.maps.LatLngLiteral;
	zoom = 15;
	markers: { position: google.maps.LatLngLiteral; title: string }[] = [];

	ngOnInit() {
		this.initMarkers();
	}
	ngOnChanges(changes: SimpleChanges) {
		if (
			changes['pokemon'] &&
			this.pokemon &&
			this.pokemon.locations &&
			this.pokemon.locations.length > 0
		) {
			this.initMarkers();
		}
	}

	initMarkers() {
		if (
			this.pokemon &&
			this.pokemon.locations &&
			this.pokemon.locations.length > 0
		) {
			this.center = this.pokemon.locations[0];
			this.markers = this.pokemon.locations.map((loc) => ({
				position: loc,
				title: this.pokemon.nombre,
			}));
		}
	}

	selectedPokemonMapa: LittlePokemonAmpliada[] = [];

	onMarkerClick(marker: any, markerRef: MapMarker) {
		this.selectedPokemonMapa = marker.info;
		this.infoWindow.open(markerRef);
	}
}
