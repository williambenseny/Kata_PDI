import { createAction, props } from '@ngrx/store';

export const loadLaunches = createAction('[Launch List] Load Launches');
export const loadLaunchesSuccess = createAction('[Launch List] Load Launches Success', props<{ launches: any[] }>());
export const loadLaunchesError = createAction('[Launch List] Load Launches Error', props<{ error: unknown }>());
