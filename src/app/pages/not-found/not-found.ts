import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <p class="text-7xl font-bold text-indigo-600">404</p>
      <h1 class="text-2xl font-bold text-gray-800 dark:text-white mt-4">Page not found</h1>
      <p class="text-gray-500 dark:text-gray-400 mt-2">The page you're looking for doesn't exist.</p>
      <a routerLink="/dashboard"
        class="mt-6 px-5 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
        Back to Dashboard
      </a>
    </div>
  `,
})
export class NotFoundComponent {}
