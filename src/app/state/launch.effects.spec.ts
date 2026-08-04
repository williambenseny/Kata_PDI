import { TestBed } from '@angular/core/testing';
import { Actions } from '@ngrx/effects';
import { Action } from '@ngrx/store';
import { firstValueFrom, Observable, of, Subject, throwError } from 'rxjs';

import { Launch } from '../services/launch.model';
import { SpacexService } from '../services/spacex';
import * as LaunchActions from './launch.actions';
import { LaunchEffects } from './launch.effects';

describe('LaunchEffects', () => {
  let actions$: Subject<Action>;
  let effects: LaunchEffects;
  const spacexService: { getPastLaunches: () => Observable<Launch[]> } = {
    getPastLaunches: () => of([])
  };

  beforeEach(() => {
    actions$ = new Subject<Action>();
    TestBed.configureTestingModule({
      providers: [
        LaunchEffects,
        { provide: Actions, useValue: actions$ },
        { provide: SpacexService, useValue: spacexService }
      ]
    });
    effects = TestBed.inject(LaunchEffects);
  });

  it('loads launches from the local service', async () => {
    const launches: Launch[] = [{
      flight_number: 1,
      mission_name: 'FalconSat',
      launch_date_local: '2006-03-25T10:30:00+12:00',
      launch_success: false,
      details: null,
      links: {
        mission_patch_small: null,
        article_link: null,
        video_link: null,
        wikipedia: null
      },
      rocket: { rocket_name: 'Falcon 1', rocket_type: 'Merlin A' },
      launch_site: { site_name_long: 'Kwajalein Atoll' }
    }];
    spacexService.getPastLaunches = () => of(launches);

    const result = firstValueFrom(effects.loadLaunches$);
    actions$.next(LaunchActions.loadLaunches());

    await expect(result).resolves.toEqual(LaunchActions.loadLaunchesSuccess({ launches }));
  });

  it('dispatches an error action when loading fails', async () => {
    const error = new Error('Unable to load launches');
    spacexService.getPastLaunches = () => throwError(() => error);

    const result = firstValueFrom(effects.loadLaunches$);
    actions$.next(LaunchActions.loadLaunches());

    await expect(result).resolves.toEqual(LaunchActions.loadLaunchesError({ error: error.message }));
  });
});