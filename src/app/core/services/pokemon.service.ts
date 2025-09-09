import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import {
	LittlePokemon,
	LittlePokemonAmpliada,
	ResponseA,
} from '../interfaces/little.interface';

@Injectable({ providedIn: 'root' })
export class PokemonService {
	private baseUrl = 'https://apipokemon-s23k.onrender.com';

	constructor(private http: HttpClient) {}

	//devolver un objeto que contiene un array de Pokémon y quizás otros datos
	getPokemons(): Observable<ResponseA> {
		return this.http.get<ResponseA>(`${this.baseUrl}/pokemons`);
	}

	//devuelve solo un objeto Pokémon
	getPokemonById(id: number): Observable<LittlePokemon> {
		return this.http.get<LittlePokemon>(`${this.baseUrl}/pokemon/${id}`);
	}

	//devuelve (UNO)el Pokémon creado o actualizado.
	addPokemon(pokemon: LittlePokemon): Observable<LittlePokemon> {
		return this.http.post<LittlePokemon>(
			`${this.baseUrl}/pokemons`,
			pokemon
		);
	}

	updatePokemon(
		id: number,
		pokemon: LittlePokemon
	): Observable<LittlePokemon> {
		return this.http.put<LittlePokemon>(
			`${this.baseUrl}/pokemon/${id}`,
			pokemon
		);
	}

	deletePokemon(id: number): Observable<any> {
		return this.http.delete(`${this.baseUrl}/pokemon/${id}`);
	}

	getPokemonAmpliadoById(id: number): Observable<LittlePokemonAmpliada> {
		return this.http.get<LittlePokemonAmpliada>(
			`${this.baseUrl}/pokemon/${id}`
		);
	}

	getPokemonsAmpliadosByIds(
		ids: number[]
	): Observable<LittlePokemonAmpliada[]> {
		const requests = ids.map((id) => this.getPokemonAmpliadoById(id));
		return forkJoin(requests);
	}
}
