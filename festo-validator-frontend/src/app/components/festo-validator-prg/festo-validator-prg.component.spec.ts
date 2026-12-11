import {ComponentFixture, TestBed} from '@angular/core/testing';
import { FestoValidatorPrgComponent} from "./festo-validator-prg.component";
import {TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {Observable, of} from "rxjs";

describe('FestoValidatorPrgComponent', () => {
  let fixture: ComponentFixture<FestoValidatorPrgComponent>;
  let component: FestoValidatorPrgComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FestoValidatorPrgComponent],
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

    fixture = TestBed.createComponent(FestoValidatorPrgComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});
