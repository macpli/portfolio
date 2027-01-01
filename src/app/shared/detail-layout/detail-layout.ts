import { Component, input } from '@angular/core';
import { BackButton } from '../back-button/back-button';
import { CardSpec } from '../card/card';

@Component({
  selector: 'app-detail-layout',
  imports: [BackButton],
  templateUrl: './detail-layout.html',
  styleUrl: './detail-layout.css',
})
export class DetailLayout {
  title = input.required<string>();
  subtitle = input<string>();
  meta = input<string>();
  imageUrl = input<string>();
  imageAlt = input<string>('');
  specs = input<CardSpec[]>([]);
  tags = input<string[]>([]);
  href = input<string>();
  linkLabel = input<string>('GitHub');
}
