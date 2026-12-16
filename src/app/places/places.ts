import { Component, input, output } from '@angular/core';
import { PlaceModel } from './place.model';

@Component({
  imports: [],
  selector: 'app-places',
  styleUrl: './places.css',
  templateUrl: './places.html',
})
export class Places {
  places = input.required<PlaceModel[]>();
  selectPlace = output<PlaceModel>();

  onSelectPlace(place: PlaceModel) {
    this.selectPlace.emit(place);
  }
}
