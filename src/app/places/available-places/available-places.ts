import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PlacesContainer } from '../places-container/places-container';
import { PlaceModel } from '../place.model';
import { Places } from '../places';
import { PlacesService } from '../places.service';

@Component({
  imports: [PlacesContainer, Places],
  selector: 'app-available-places',
  styleUrl: './available-places.css',
  templateUrl: './available-places.html',
})
export class AvailablePlaces implements OnInit {
  places = signal<PlaceModel[] | undefined>(undefined);
  isFetching = signal(false);
  errorOccured = signal('');

  private destroyRef = inject(DestroyRef);
  private placeService = inject(PlacesService);

  nodeServerURL = 'http://localhost:3000';

  ngOnInit() {
    this.isFetching.set(true);
    const subscription = this.placeService.loadAvailablePlaces().subscribe({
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

  onSelectPlace(selectedPlace: PlaceModel) {
    const subscription = this.placeService.addPlaceToUserPlaces(selectedPlace.id).subscribe({
      next: (resData) => console.log(resData),
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
