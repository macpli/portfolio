import { Component } from "@angular/core";
import { About } from "../about/about";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [About],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
})
export class HomeComponent {}
