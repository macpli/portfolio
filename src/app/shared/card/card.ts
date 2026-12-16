import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface CardSpec {
  label: string;
  value: string;
}

@Component({
  selector: 'card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  title = input.required<string>();
  subtitle = input<string>();
  meta = input<string>();
  description = input<string>();
  imageUrl = input<string>();
  imageAlt = input<string>('');
  specs = input<CardSpec[]>([]);
  tags = input<string[]>([]);
  routerLink = input<string | any[]>();
  href = input<string>();
  linkLabel = input<string>('View');
}
