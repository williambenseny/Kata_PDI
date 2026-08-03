import { launchReducer, initialState } from './launch.reducer';
import { Launch } from '../services/launch.model';
import * as LaunchActions from './launch.actions';

describe('launchReducer', () => {
  it('copies the successful launch payload without mutating the previous state', () => {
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

    const nextState = launchReducer(
      initialState,
      LaunchActions.loadLaunchesSuccess({ launches })
    );

    expect(nextState).not.toBe(initialState);
    expect(nextState.launches).toEqual(launches);
    expect(nextState.launches).not.toBe(launches);
    expect(initialState.launches).toEqual([]);
  });

  it('stores the loading error and ends the loading state', () => {
    const error = new Error('Unable to load launches');
    const loadingState = { ...initialState, loading: true };

    const nextState = launchReducer(
      loadingState,
      LaunchActions.loadLaunchesError({ error })
    );

    expect(nextState).toEqual({ ...loadingState, loading: false, error });
  });

  it('adds and removes a favorite without mutating the previous state', () => {
    const favoriteState = launchReducer(
      initialState,
      LaunchActions.toggleFavorite({ flightNumber: 1 })
    );
    const unfavoritedState = launchReducer(
      favoriteState,
      LaunchActions.toggleFavorite({ flightNumber: 1 })
    );

    expect(favoriteState.favoriteIds).toEqual([1]);
    expect(favoriteState.favoriteIds).not.toBe(initialState.favoriteIds);
    expect(unfavoritedState.favoriteIds).toEqual([]);
  });
});
