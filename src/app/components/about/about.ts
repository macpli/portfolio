import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { BackButton } from "../../shared/back-button/back-button";


@Component({
  selector: 'app-about',
  imports: [BackButton],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  ngOnInit() {
    console.log('676767')
  }
}
