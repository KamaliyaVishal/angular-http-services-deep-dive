import { Component, DestroyRef, inject, signal } from '@angular/core';
import { PlacesContainer } from '../places-container/places-container';
import { PlaceModel } from '../place.model';
import { Places } from '../places';
import { PlacesService } from '../places.service';

@Component({
  imports: [PlacesContainer, Places],
  selector: 'app-user-places',
  styleUrl: './user-places.css',
  templateUrl: './user-places.html',
})
export class UserPlaces {
  isFetching = signal(false);
  errorOccured = signal('');

  private destroyRef = inject(DestroyRef);
  private placeService = inject(PlacesService);

  places = this.placeService.loadedUserPlaces;

  ngOnInit() {
    this.isFetching.set(true);
    const subscription = this.placeService.loadUserPlaces().subscribe({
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

  onSelectPlace(selectedPlace: PlaceModel) {
    const subscription = this.placeService.removeUserPlace(selectedPlace).subscribe({
      next: (resData) => console.log(resData),
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
