import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { LaunchesListComponent } from './launches-list';
import { SpacexService } from '../../services/spacex';

describe('LaunchesList', () => {
  let component: LaunchesListComponent;
  let fixture: ComponentFixture<LaunchesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaunchesListComponent],
      providers: [
        {
          provide: SpacexService,
          useValue: { getPastLaunches: () => of([]) }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LaunchesListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
