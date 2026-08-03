import { ComponentFixture, TestBed } from '@angular/core/testing';
import { convertToParamMap } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { LaunchDetailsComponent } from './launch-details';
import * as LaunchActions from '../../state/launch.actions';

describe('LaunchDetailsComponent', () => {
  let component: LaunchDetailsComponent;
  let fixture: ComponentFixture<LaunchDetailsComponent>;
  const store = {
    dispatch: vi.fn(),
    select: () => of(null)
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaunchDetailsComponent],
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ id: '1' })) } },
        { provide: Store, useValue: store }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LaunchDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('dispatches the load action on initialization', () => {
    expect(store.dispatch).toHaveBeenCalledWith(LaunchActions.loadLaunches());
  });

  it('dispatches the favorite action for the selected launch', () => {
    component.toggleFavorite(1);

    expect(store.dispatch).toHaveBeenCalledWith(LaunchActions.toggleFavorite({ flightNumber: 1 }));
  });
});
