
// app.config.ts
// Corrected configuration for Angular 20.x standalone app.
// - Uses importProvidersFrom(FormsModule) to enable template-driven forms globally.
// Why: FormsModule provides directives like ngModel; importProvidersFrom adapts NgModules for standalone providers.
// - No 'provideForms' — that's not an Angular API. This fixes the TS error.
// - Includes other providers for routing, HTTP, etc., as before.

import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; // Import FormsModule here

import { routes } from './app.routes';
import { tokenInterceptor } from './services/token-interceptor';
import { AuthService } from './services/auth-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withFetch(),               // ← Enables native fetch (required for clean SSR)
      withInterceptors([tokenInterceptor])
    ),
    importProvidersFrom(FormsModule), // Enables template-driven forms app-wide
    AuthService // Provide the auth service
  ]
};
