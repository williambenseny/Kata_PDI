import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { BehaviorSubject, combineLatest, distinctUntilChanged, map } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import * as LaunchActions from '../../state/launch.actions';
import { selectAllLaunches, selectFavoriteIds, selectIsLoading, selectLaunchError } from '../../state/launch.selectors';
import { Launch } from '../../services/launch.model';

interface LaunchListItem extends Launch {
  isFavorite: boolean;
}

@Component({
  selector: 'app-launches-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule, MatIconModule, MatChipsModule],
  templateUrl: './launches-list.html',
  styleUrl: './launches-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LaunchesListComponent implements OnInit {
  searchTerm = '';

  private readonly store = inject(Store);
  private readonly searchTerm$ = new BehaviorSubject<string>('');

  readonly isLoading$ = this.store.select(selectIsLoading);
  readonly error$ = this.store.select(selectLaunchError);
  readonly filteredLaunches$ = combineLatest([
    this.store.select(selectAllLaunches),
    this.store.select(selectFavoriteIds),
    this.searchTerm$.pipe(
      map(searchTerm => searchTerm.trim().toLocaleLowerCase()),
      distinctUntilChanged()
    )
  ]).pipe(
    map(([launches, favoriteIds, searchTerm]): LaunchListItem[] => {
      const favoriteIdSet = new Set(favoriteIds);

      return launches
        .filter(launch => launch.mission_name.toLocaleLowerCase().includes(searchTerm))
        .map(launch => ({ ...launch, isFavorite: favoriteIdSet.has(launch.flight_number) }));
    })
  );


  ngOnInit(): void {
    this.store.dispatch(LaunchActions.loadLaunches());
  }

  onSearchChange(): void {
    this.searchTerm$.next(this.searchTerm);
  }

  toggleFavorite(flightNumber: number): void {
    this.store.dispatch(LaunchActions.toggleFavorite({ flightNumber }));
  }
}