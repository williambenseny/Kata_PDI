import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpacexService } from '../../services/spacex';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';


@Component({
  selector: 'app-launches-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatIconModule, MatChipsModule],
  templateUrl: './launches-list.html',
  styleUrl: './launches-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LaunchesListComponent implements OnInit {
  allLaunches: any[] = [];
  filteredLaunches: any[] = [];
  searchTerm: string = '';

  private readonly destroyRef = inject(DestroyRef);

  constructor(private readonly spacexService: SpacexService) {}


  ngOnInit(): void {
    this.loadLaunches();
  }

  loadLaunches(): void {
    this.spacexService
      .getPastLaunches()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(data => {
        this.allLaunches = [...data];
        this.filteredLaunches = [...data];
      });
  }

  onSearchChange(): void {
    const normalizedSearchTerm = this.searchTerm.trim().toLocaleLowerCase();

    this.filteredLaunches = this.allLaunches.filter(launch =>
      launch.mission_name.toLocaleLowerCase().includes(normalizedSearchTerm)
    );
  }

  trackByFlightNumber(_: number, launch: { flight_number: number }): number {
    return launch.flight_number;
  }
}