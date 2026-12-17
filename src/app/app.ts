import { Component, inject, signal } from '@angular/core';
import { AvailablePlaces } from './places/available-places/available-places';
import { UserPlaces } from './places/user-places/user-places';
import { ErrorService } from './shared/error.service';
import { ErrorModal } from './shared/modal/error-modal/error-modal/error-modal';

@Component({
  imports: [AvailablePlaces, UserPlaces, ErrorModal],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-http-services-deep-dive');
  private errorSevice = inject(ErrorService);

  error = this.errorSevice.error;
}
