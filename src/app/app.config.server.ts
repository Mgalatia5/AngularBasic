import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes))
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);


// app.config.ts
// Updated config to provide new guards.
// Why: In standalone, provide all services/guards here.

// import { ApplicationConfig } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { provideHttpClient, withInterceptors } from '@angular/common/http';
// import { provideForms } from '@angular/forms';
// import { provideAnimations } from '@angular/platform-browser/animations';

// import { routes } from './app.routes';
// import { tokenInterceptor } from './services/token-interceptor';
// import { AuthService } from './services/auth-service';
// // No need to provide guards; functional guards don't require providing

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideRouter(routes),
//     provideHttpClient(withInterceptors([tokenInterceptor])),
//     provideForms(),
//     provideAnimations(),
//     AuthService // Provide service
//   ]
// };


// app.config.ts
// Corrected configuration for Angular 20.x standalone app.
// - Uses importProvidersFrom(FormsModule) to enable template-driven forms globally.
// Why: FormsModule provides directives like ngModel; importProvidersFrom adapts NgModules for standalone providers.
// - No 'provideForms' — that's not an Angular API. This fixes the TS error.
// - Includes other providers for routing, HTTP, etc., as before.




// import { ApplicationConfig, importProvidersFrom } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { provideHttpClient, withInterceptors } from '@angular/common/http';
// import { FormsModule } from '@angular/forms'; // Import FormsModule here
// import { provideAnimations } from '@angular/platform-browser/animations'; // Optional

// import { routes } from './app.routes';
// import { tokenInterceptor } from './services/token-interceptor';
// import { AuthService } from './services/auth-service';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideRouter(routes),
//     provideHttpClient(withInterceptors([tokenInterceptor])),
//     importProvidersFrom(FormsModule), // Enables template-driven forms app-wide
//     provideAnimations(), // Optional: For animations if needed
//     AuthService // Provide the auth service
//   ]
// };


