import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderService } from '../../../services/loader-service';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.html',
  styleUrl: './loader.css',
})
export class Loader {
  constructor(private loaderService: LoaderService) {}

  // Computed signal tracks loading state
  isLoading = computed(() => this.loaderService.loading());
}

