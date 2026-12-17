import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PlacesContainer } from '../places-container/places-container';
import { PlaceModel } from '../place.model';
import { Places } from '../places';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Component({
  imports: [PlacesContainer, Places],
  selector: 'app-available-places',
  styleUrl: './available-places.css',
  templateUrl: './available-places.html',
})
export class AvailablePlaces implements OnInit {

  places = signal<PlaceModel[] | undefined>(undefined);
  isFetching = signal(false);
  private httpClient = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  nodeServerURL = 'http://localhost:3000';

  ngOnInit() {
    this.isFetching.set(true);
    const subscription = this.httpClient
      .get<{ places: PlaceModel[] }>(this.nodeServerURL + '/places')
      .pipe(
        map((resData) => resData.places)
      )
      .subscribe({
        next: (places) => {
          this.places.set(places);
        },
        complete: () => {
          this.isFetching.set(false);
        }
      });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

}
