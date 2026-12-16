import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AvailablePlaces } from './places/available-places/available-places';
import { UserPlaces } from './places/user-places/user-places';

@Component({
  imports: [RouterOutlet, AvailablePlaces, UserPlaces],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-http-services-deep-dive');
}
