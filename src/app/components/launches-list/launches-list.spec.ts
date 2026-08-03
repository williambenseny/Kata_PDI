import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { LaunchesListComponent } from './launches-list';
import { Store } from '@ngrx/store';
import * as LaunchActions from '../../state/launch.actions';

describe('LaunchesList', () => {
  let component: LaunchesListComponent;
  let fixture: ComponentFixture<LaunchesListComponent>;
  const store = {
    dispatch: vi.fn(),
    select: () => of([])
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaunchesListComponent],
      providers: [
        {
          provide: Store,
          useValue: store
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LaunchesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('dispatches the load action on initialization', () => {
    expect(store.dispatch).toHaveBeenCalledWith(LaunchActions.loadLaunches());
  });
});
