import { createFeatureSelector, createSelector } from '@ngrx/store';
import { LaunchState } from './launch.reducer';

export const selectLaunchState = createFeatureSelector<LaunchState>('launch');

export const selectAllLaunches = createSelector(selectLaunchState, state => state.launches);
export const selectIsLoading = createSelector(selectLaunchState, state => state.loading);
export const selectLaunchError = createSelector(selectLaunchState, state => state.error);
export const selectFavoriteIds = createSelector(selectLaunchState, state => state.favoriteIds);
export const selectLaunchByFlightNumber = (flightNumber: number | null) => createSelector(
	selectAllLaunches,
	launches => flightNumber === null
		? undefined
		: launches.find(launch => launch.flight_number === flightNumber)
);
export const selectIsFavorite = (flightNumber: number | null) => createSelector(
	selectFavoriteIds,
	favoriteIds => flightNumber !== null && favoriteIds.includes(flightNumber)
);
export const selectFavoriteLaunches = createSelector(
	selectAllLaunches,
	selectFavoriteIds,
	(launches, favoriteIds) => launches.filter(launch => favoriteIds.includes(launch.flight_number))
);