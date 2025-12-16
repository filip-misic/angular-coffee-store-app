import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton-loader.html',
  styleUrls: ['./skeleton-loader.css'],
})
export class SkeletonLoaderComponent {
  @Input() type: 'text' | 'card' | 'list' = 'text';
  @Input() count: number = 1;
}

