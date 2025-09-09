import { CommonModule } from '@angular/common';
import {
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	Input,
	ViewEncapsulation,
} from '@angular/core';
import { CardModule } from 'primeng/card';

@Component({
	selector: 'app-three-d',
	imports: [CommonModule, CardModule],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: './three-d.component.html',
	styleUrl: './three-d.component.scss',
	encapsulation: ViewEncapsulation.None,
})
export class ThreeDComponent {
  @Input() pokemon: any;
}
