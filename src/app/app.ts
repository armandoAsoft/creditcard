import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardFormComponent } from "./card-form/card-form.component";

@Component({
  selector: 'app-root',
  imports: [CardFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('creditcard');
}
