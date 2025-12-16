import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Location, MenuService } from '../services/menu';
import { SkeletonLoaderComponent } from '../components/skeleton-loader/skeleton-loader';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule, SkeletonLoaderComponent],
  templateUrl: './locations.html',
  styleUrls: ['./locations.css']
})
export class LocationsComponent implements OnInit {
  locations: Location[] = [];
  filteredLocations: Location[] = [];
  searchTerm = '';
  isLoading = true;
  error = '';

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.loadLocations();
  }

  loadLocations(): void {
    this.isLoading = true;
    this.error = '';

    this.menuService.getLocations().subscribe({
      next: (data) => {
        this.locations = data;
        this.filteredLocations = [...this.locations];
        this.isLoading = false;
      },
      error: (err: any) => {
        this.error = err?.userMessage || 'Failed to load locations. Please try again.';
        this.isLoading = false;
      }
    });
  }

  retry(): void {
    if (!this.isLoading) {
      this.loadLocations();
    }
  }

  trackByLocationId(_: number, location: Location): number {
    return location.id;
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    const query = term.trim().toLowerCase();

    if (!query) {
      this.filteredLocations = [...this.locations];
      return;
    }

    this.filteredLocations = this.locations.filter((loc) => {
      const haystack = `${loc.name} ${loc.address}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  getDirectionsUrl(location: Location): string {
    const query = encodeURIComponent(`${location.name} ${location.address}`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
  }
}

