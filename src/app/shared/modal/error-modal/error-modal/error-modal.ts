import { Component, inject, input } from '@angular/core';
import { Modal } from '../../modal';
import { ErrorService } from '../../../error.service';

@Component({
  imports: [Modal],
  selector: 'app-error-modal',
  styleUrl: './error-modal.css',
  templateUrl: './error-modal.html',
})
export class ErrorModal {
  title = input<string>();
  message = input<string>();
  private errorService = inject(ErrorService);

  onClearError() {
    this.errorService.clearError();
  }
}
