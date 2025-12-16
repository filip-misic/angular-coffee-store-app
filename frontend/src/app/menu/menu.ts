import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItem, MenuService } from '../services/menu';
import { CartService } from '../services/cart';
import { SkeletonLoaderComponent } from '../components/skeleton-loader/skeleton-loader';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, SkeletonLoaderComponent],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent implements OnInit {
  menuSections: MenuSection[] = [];
  isLoading = true;
  error = '';

  private readonly sectionOrder: string[] = [
    'espressos',
    'milkBased',
    'singleOrigin',
    'quickOptions'
  ];
  private readonly sectionHeadings: Record<string, string> = {
    espressos: 'Espresso Classics',
    milkBased: 'Milk-Based Favorites',
    singleOrigin: 'Single Origin Highlights',
    quickOptions: 'Quick & Ready'
  };

  constructor(
    private menuService: MenuService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.loadMenu();
  }

  loadMenu(): void {
    this.isLoading = true;
    this.error = '';

    this.menuService.getMenu().subscribe({
      next: (data) => {
        this.menuSections = this.buildSections(data);
        this.isLoading = false;
      },
      error: (err: any) => {
        this.error = err?.userMessage || 'Failed to load the menu. Please try again.';
        this.isLoading = false;
      }
    });
  }

  retry(): void {
    if (!this.isLoading) {
      this.loadMenu();
    }
  }

  trackByItemId(_: number, item: MenuItem): number {
    return item.id;
  }

  addToCart(item: MenuItem): void {
    this.cartService.addItem(item);
  }

  private buildSections(apiData: Record<string, MenuItem[]> | null | undefined): MenuSection[] {
    if (!apiData) {
      return [];
    }

    const entries = Object.entries(apiData)
      .filter(([_, items]) => Array.isArray(items) && items.length > 0)
      .map(([key, items]) => ({
        key,
        title: this.sectionHeadings[key] ?? this.formatHeading(key),
        items: items ?? []
      }));

    return entries.sort((a, b) => {
      const indexA = this.sectionOrder.indexOf(a.key);
      const indexB = this.sectionOrder.indexOf(b.key);

      if (indexA === -1 && indexB === -1) {
        return a.title.localeCompare(b.title);
      }
      if (indexA === -1) {
        return 1;
      }
      if (indexB === -1) {
        return -1;
      }
      return indexA - indexB;
    });
  }

  private formatHeading(key: string): string {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/[_-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^\w/, (char) => char.toUpperCase());
  }
}

interface MenuSection {
  key: string;
  title: string;
  items: MenuItem[];
}