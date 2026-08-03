import { createAction, props } from '@ngrx/store';
import { Launch } from '../services/launch.model';

export const loadLaunches = createAction('[Launch List] Load Launches');
export const loadLaunchesSuccess = createAction('[Launch List] Load Launches Success', props<{ launches: Launch[] }>());
export const loadLaunchesError = createAction('[Launch List] Load Launches Error', props<{ error: unknown }>());
export const toggleFavorite = createAction('[Launch] Toggle Favorite', props<{ flightNumber: number }>());
