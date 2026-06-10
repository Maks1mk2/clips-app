import { Component, signal, inject } from '@angular/core';
import { NavComponent } from './core/nav/nav.component';
import { AuthModalComponent } from './user/auth-modal/auth-modal.component';
import { ModalService } from './services/modal.service';

@Component({
  selector: 'app-root',
  imports: [NavComponent, AuthModalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  protected readonly title = signal('angular-basics');

  showModal = signal(true);
  modal = inject(ModalService);

  ngOnInit() {
    setInterval(() => {
      this.showModal.set(!this.showModal());
      console.log(this.modal.modals());
    }, 1000)
  }
}
