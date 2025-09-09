import { Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { ErrorComponent } from './error/error.component';
import { EditarComponent } from '../shared/components/editar/editar.component';
import { ThreeDComponent } from '../shared/components/three-d/three-d.component';

//cuando estemos en el path vacio (localhost sin barras), vamos a cargar el componente tabla
export const routes: Routes = [
	{ path: '', component: MainComponent },
	{ path: 'error', component: ErrorComponent },
	{ path: 'pokemons/editar/:id', component: EditarComponent },
	{ path: 'pokemons/threed/:id', component: ThreeDComponent },
];
