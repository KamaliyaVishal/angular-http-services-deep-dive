import { Injectable, signal } from '@angular/core';

import { PlaceModel } from './place.model';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private userPlaces = signal<PlaceModel[]>([]);

  loadedUserPlaces = this.userPlaces.asReadonly();

  loadAvailablePlaces() { }

  loadUserPlaces() { }

  addPlaceToUserPlaces(place: PlaceModel) { }

  removeUserPlace(place: PlaceModel) { }
}
