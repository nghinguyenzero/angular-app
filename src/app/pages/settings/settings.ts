import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './settings.html',
})
export class SettingsComponent {
  protected name = signal('Nghi Nguyen');
  protected email = signal('nguyenvinhtriet@gmail.com');
  protected saved = signal(false);

  save() {
    this.saved.set(true);
    setTimeout(() => this.saved.set(false), 2500);
  }
}
