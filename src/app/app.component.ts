import { Component, OnInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'globus-bank-fintech-summit-registration';

  isDarkMode = false;

  constructor(private renderer: Renderer2) {}

  ngOnInit() {
    this.setLightTheme();
  }

  setLightTheme() {
    const theme = 'light';
    return this.renderer.setAttribute(document.body, 'data-theme', theme);
  }

  // Method to toggle dark mode if you want that feature
  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    const theme = this.isDarkMode ? 'dark' : 'light';
    this.renderer.setAttribute(document.body, 'data-theme', theme);
  }
}
