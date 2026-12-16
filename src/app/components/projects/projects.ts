import { Component } from '@angular/core';
import { BackButton } from '../../shared/back-button/back-button';
import { Card } from '../../shared/card/card';

@Component({
  selector: 'app-projects',
  imports: [BackButton, Card],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {

}
