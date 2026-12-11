import {ComponentFixture, TestBed} from '@angular/core/testing';
import { FestoValidatorAppComponent} from "./FestoValidatorApp.component";
import {TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {Observable, of} from "rxjs";

describe('FestoValidatorAppComponent', () => {
  let fixture: ComponentFixture<FestoValidatorAppComponent>;
  let component: FestoValidatorAppComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FestoValidatorAppComponent],
      imports: [TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader, useValue: {
            getTranslation(): Observable<Record<string, string>> {
              return of({});
            }
          }
        }
      })],
    }).compileComponents();

    fixture = TestBed.createComponent(FestoValidatorAppComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});
