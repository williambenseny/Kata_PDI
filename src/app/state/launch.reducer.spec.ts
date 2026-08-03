import { launchReducer, initialState } from './launch.reducer';
import * as LaunchActions from './launch.actions';

describe('launchReducer', () => {
  it('copies the successful launch payload without mutating the previous state', () => {
    const launches = [{ flight_number: 1 }];

    const nextState = launchReducer(
      initialState,
      LaunchActions.loadLaunchesSuccess({ launches })
    );

    expect(nextState).not.toBe(initialState);
    expect(nextState.launches).toEqual(launches);
    expect(nextState.launches).not.toBe(launches);
    expect(initialState.launches).toEqual([]);
  });
});