import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  cardNumber = input<string | null>();
  name = input<string | null>();
  expiration = input<string | null>();
}
