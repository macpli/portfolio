import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-intro',
  imports: [],
  templateUrl: './page-intro.html',
  styleUrl: './page-intro.css',
})
export class PageIntro {
  title = input.required<string>();
  subtitle = input<string>();
  description = input<string>();
}
