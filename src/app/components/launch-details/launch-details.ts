import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { distinctUntilChanged, map, switchMap } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import * as LaunchActions from '../../state/launch.actions';
import { selectIsLoading, selectLaunchByFlightNumber, selectLaunchError, selectIsFavorite } from '../../state/launch.selectors';

@Component({
  selector: 'app-launch-details',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatCardModule, MatChipsModule, MatIconModule],
  templateUrl: './launch-details.html',
  styleUrl: './launch-details.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LaunchDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  readonly flightNumber$ = this.route.paramMap.pipe(
    map(params => Number(params.get('id'))),
    map(flightNumber => Number.isInteger(flightNumber) && flightNumber > 0 ? flightNumber : null),
    distinctUntilChanged()
  );
  readonly isLoading$ = this.store.select(selectIsLoading);
  readonly error$ = this.store.select(selectLaunchError);
  readonly launch$ = this.flightNumber$.pipe(
    switchMap(flightNumber => this.store.select(selectLaunchByFlightNumber(flightNumber)))
  );
  readonly isFavorite$ = this.flightNumber$.pipe(
    switchMap(flightNumber => this.store.select(selectIsFavorite(flightNumber)))
  );

  ngOnInit(): void {
    this.store.dispatch(LaunchActions.loadLaunches());
  }

  toggleFavorite(flightNumber: number): void {
    this.store.dispatch(LaunchActions.toggleFavorite({ flightNumber }));
  }
}
