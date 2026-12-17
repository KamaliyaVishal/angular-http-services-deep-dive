import { Component, DestroyRef, inject, signal } from '@angular/core';
import { PlacesContainer } from '../places-container/places-container';
import { PlaceModel } from '../place.model';
import { HttpClient } from '@angular/common/http';
import { catchError, map, throwError } from 'rxjs';
import { Places } from '../places';

@Component({
  imports: [PlacesContainer, Places],
  selector: 'app-user-places',
  styleUrl: './user-places.css',
  templateUrl: './user-places.html',
})
export class UserPlaces {
  places = signal<PlaceModel[] | undefined>(undefined);
  isFetching = signal(false);
  errorOccured = signal('');

  private httpClient = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  nodeServerURL = 'http://localhost:3000';

  ngOnInit() {
    this.isFetching.set(true);
    const subscription = this.httpClient
      .get<{ places: PlaceModel[] }>(this.nodeServerURL + '/user-places')
      .pipe(
        map((resData) => resData.places),
        catchError((error) => {
          return throwError(() => {
            console.log(error);
            return new Error(
              'Somthing went wrong while fetching your favorite places. Please try again later.',
            );
          });
        }),
      )
      .subscribe({
        next: (places) => {
          this.places.set(places);
        },
        error: (error: Error) => {
          this.errorOccured.set(error.message);
          this.isFetching.set(false);
        },
        complete: () => {
          this.isFetching.set(false);
        },
      });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
