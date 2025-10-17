import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { routes } from './app.routes';
import { issueReducer } from './store/issue.reducer';
import { IssueEffects } from './store/issue.effects';
import { InMemoryDataService } from './data/mock-api-service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideStore({ issues: issueReducer }),
    provideEffects([IssueEffects]),
    provideStoreDevtools({ maxAge: 25 }),
    importProvidersFrom(BrowserAnimationsModule),
    importProvidersFrom(
      HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService)
    ), // ✅ include here inside providers
  ],
};
