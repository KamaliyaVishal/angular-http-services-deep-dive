import { Component, signal } from '@angular/core';
import { PlacesContainer } from '../places-container/places-container';
import { PlaceModel } from '../place.model';
import { Places } from '../places';

@Component({
  imports: [PlacesContainer, Places],
  selector: 'app-available-places',
  styleUrl: './available-places.css',
  templateUrl: './available-places.html',
})
export class AvailablePlaces {
  places = signal<PlaceModel[] | undefined>(undefined);
}
