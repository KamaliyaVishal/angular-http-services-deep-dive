import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-places-container',
  styleUrl: './places-container.css',
  templateUrl: './places-container.html',
})
export class PlacesContainer {
  title = input.required<string>();
}
