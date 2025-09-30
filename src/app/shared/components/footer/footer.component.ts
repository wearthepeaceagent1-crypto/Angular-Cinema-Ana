import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  // currentYear = computed(() => new Date().getFullYear());
  currentYear = computed(() => {
    return new Date().getFullYear();
  });
 }
