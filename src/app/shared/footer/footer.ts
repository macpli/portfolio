import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected themeService = inject(ThemeService);
  protected currentYear = new Date().getFullYear();

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
