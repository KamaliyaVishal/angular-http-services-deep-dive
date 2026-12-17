import { inject, Injectable, signal } from '@angular/core';

import { PlaceModel } from './place.model';
import { HttpClient } from '@angular/common/http';
import { catchError, map, take, tap, throwError } from 'rxjs';
import { ErrorService } from '../shared/error.service';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private userPlaces = signal<PlaceModel[]>([]);
  nodeServerURL = 'http://localhost:3000';
  private httpClient = inject(HttpClient);
  private errorService = inject(ErrorService);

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
    const beforePlacesUpdated = this.userPlaces();
    if (!beforePlacesUpdated.some((p) => p.id == place.id)) {
      this.userPlaces.set([...beforePlacesUpdated, place]);
    }

    return this.httpClient.put(this.nodeServerURL + '/user-places', { placeId: place.id }).pipe(
      catchError((error) => {
        this.userPlaces.set(beforePlacesUpdated);
        this.errorService.showError('Failed to store selected places.');
        return throwError(() => new Error('Failed to store selected place.'));
      }),
    );
  }

  removeUserPlace(place: PlaceModel) {
    const beforePlacesRemoved = this.userPlaces();
    if (beforePlacesRemoved.some((p) => p.id == place.id)) {
      this.userPlaces.set(beforePlacesRemoved.filter((p) => p.id !== place.id));
    }

    return this.httpClient.delete(this.nodeServerURL + '/user-places/' + place.id).pipe(
      catchError((error) => {
        this.userPlaces.set(beforePlacesRemoved);
        this.errorService.showError('Failed to remove selected places.');
        return throwError(() => new Error('Failed to remove selected places.'));
      }),
    );
  }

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
