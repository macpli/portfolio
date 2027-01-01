import { Component } from '@angular/core';
import { BackButton } from '../../shared/back-button/back-button';
import { Card } from '../../shared/card/card';
import { PageIntro } from '../../shared/page-intro/page-intro';

@Component({
  selector: 'app-projects',
  imports: [BackButton, Card, PageIntro],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {

}
