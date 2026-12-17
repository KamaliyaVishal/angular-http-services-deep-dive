import { inject, Injectable, signal } from '@angular/core';

import { PlaceModel } from './place.model';
import { HttpClient } from '@angular/common/http';
import { catchError, map, take, tap, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private userPlaces = signal<PlaceModel[]>([]);
  nodeServerURL = 'http://localhost:3000';
  private httpClient = inject(HttpClient);

  loadedUserPlaces = this.userPlaces.asReadonly();

  loadAvailablePlaces() {
    return this.fetchPlaces(
      '/places',
      'Somthing went wrong while fetching avilable places. Please try again later.',
    );
  }

  loadUserPlaces() {
    return this.fetchPlaces(
      '/user-places',
      'Somthing went wrong while fetching your favorite places. Please try again later.',
    ).pipe(
      tap({
        next: (userPlaces) => this.userPlaces.set(userPlaces),
      }),
    );
  }

  addPlaceToUserPlaces(place: PlaceModel) {
    this.userPlaces.update((prevPlaces) => [...prevPlaces, place]);

    return this.httpClient.put(this.nodeServerURL + '/user-places', { placeId: place.id });
  }

  removeUserPlace(place: PlaceModel) {}

  private fetchPlaces(endPoint: string, errorMesage: string) {
    return this.httpClient.get<{ places: PlaceModel[] }>(this.nodeServerURL + endPoint).pipe(
      map((resData) => resData.places),
      catchError((error) => {
        return throwError(() => {
          console.log(error);
          return new Error(errorMesage);
        });
      }),
    );
  }
}
