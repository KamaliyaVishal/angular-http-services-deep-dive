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
  places = signal<PlaceModel[] | undefined>(undefined);
  isFetching = signal(false);
  errorOccured = signal('');

  private destroyRef = inject(DestroyRef);
  private placeService = inject(PlacesService);

  ngOnInit() {
    this.isFetching.set(true);
    const subscription = this.placeService.loadUserPlaces().subscribe({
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
