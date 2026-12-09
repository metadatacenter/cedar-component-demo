import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

// Importing the bundle is what defines the cedar-embeddable-editor element. Nothing
// references it by name, so it is imported for its side effect alone.
import 'cedar-embeddable-editor/cedar-embeddable-editor.js';

import { routes } from './app.routes';
import { AppConfigService } from './services/app-config.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    AppConfigService,
    // Load the configuration and template before bootstrap so they are ready when
    // the dashboard renders.
    provideAppInitializer(() => inject(AppConfigService).loadAppConfig())
  ]
};
