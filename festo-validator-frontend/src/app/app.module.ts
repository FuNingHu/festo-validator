import { DoBootstrap, Injector, NgModule } from '@angular/core';
import { FestoValidatorAppComponent } from './components/festo-validator-app/festo-validator-app.component';
import { FestoValidatorPrgComponent } from './components/festo-validator-prg/festo-validator-prg.component';

import { UIAngularComponentsModule } from '@universal-robots/ui-angular-components';
import { BrowserModule } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { HttpBackend, HttpClientModule } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import {MultiTranslateHttpLoader} from 'ngx-translate-multi-http-loader';
import { PATH } from '../generated/contribution-constants';
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";

export const httpLoaderFactory = (http: HttpBackend) =>
    new MultiTranslateHttpLoader(http, [
      { prefix: PATH + '/assets/i18n/', suffix: '.json' },
      { prefix: './ui/assets/i18n/', suffix: '.json' },
    ]);

@NgModule({

  declarations: [
      FestoValidatorAppComponent,
      FestoValidatorPrgComponent
],
    imports: [
      BrowserModule,
      BrowserAnimationsModule,
      UIAngularComponentsModule,
      HttpClientModule,
      TranslateModule.forRoot({
        loader: { provide: TranslateLoader, useFactory: httpLoaderFactory, deps: [HttpBackend] },
        useDefaultLang: false,
      })
    ],
    providers: [],
})

export class AppModule implements DoBootstrap {
  constructor(private injector: Injector) {
  }

  ngDoBootstrap() {
    const festovalidatorappComponent = createCustomElement(FestoValidatorAppComponent, {injector: this.injector});
    customElements.define('funh-festo-validator-festo-validator-app', festovalidatorappComponent);
    const festovalidatorprgComponent = createCustomElement(FestoValidatorPrgComponent, {injector: this.injector});
    customElements.define('funh-festo-validator-festo-validator-prg', festovalidatorprgComponent);
  }

  // This function is never called, because we don't want to actually use the workers, just tell webpack about them
  registerWorkersWithWebPack() {
    new Worker(new URL('./components/festo-validator-app/festo-validator-app.behavior.worker.ts'
        /* webpackChunkName: "festo-validator-app.worker" */, import.meta.url), {
      name: 'festo-validator-app',
      type: 'module'
    });new Worker(new URL('./components/festo-validator-prg/festo-validator-prg.behavior.worker.ts'
        /* webpackChunkName: "festo-validator-prg.worker" */, import.meta.url), {
      name: 'festo-validator-prg',
      type: 'module'
    });
  }
}

