import { Component } from '@angular/core';
import { BackButton } from '../../shared/back-button/back-button';
import { Card } from '../../shared/card/card';
@Component({
  selector: 'app-keyboards',
  imports: [BackButton, Card],
  templateUrl: './keyboards.html',
  styleUrl: './keyboards.css',
})
export class Keyboards {
}
