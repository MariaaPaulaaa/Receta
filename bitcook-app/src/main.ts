import { bootstrapApplication } from '@angular/platform-browser';
import 'zone.js';  // Included to fix NG0908
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .then(() => console.log('Bootstrap success! (App)'))
  .catch((err) => console.error('Bootstrap error:', err));
