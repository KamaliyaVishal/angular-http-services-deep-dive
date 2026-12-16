import { Component } from '@angular/core';
import { PlacesContainer } from '../places-container/places-container';

@Component({
  imports: [PlacesContainer],
  selector: 'app-user-places',
  styleUrl: './user-places.css',
  templateUrl: './user-places.html',
})
export class UserPlaces {}
