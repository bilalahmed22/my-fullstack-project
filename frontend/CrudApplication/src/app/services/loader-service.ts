import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoaderService {


  loading = signal(false);
 private showTimeout: any = null;
  show(): void {
    // setTimeout(() => {
      this.loading.set(true);
      // this.showTimeout = null;
    // }, 2000);
    // this.loading.set(true);
  }

  hide(): void {
    // clearTimeout(this.showTimeout);
    // this.showTimeout = null;
    this.loading.set(false);
  }
}
