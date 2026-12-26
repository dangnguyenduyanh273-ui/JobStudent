import { TranslatePipe } from '@ngx-translate/core';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { Job, matchingShifts } from '../../models/job.model';
import { EmptyState } from '../../shared/empty-state/empty-state.component';
import { FestiveLights } from '../../shared/festive/festive-lights.component';
import { Skeleton } from '../../shared/skeleton/skeleton.component';
import { JobCard } from '../jobs/job-card/job-card.component';
import { JobService } from '../jobs/job.service';
import { injectAvailability } from '../profile/availability';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe, RouterLink, JobCard, EmptyState, Skeleton, FestiveLights],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class Home {
  private readonly jobService = inject(JobService);

  protected readonly user = inject(AuthService).user;
  protected readonly availability = injectAvailability();
  protected readonly loading = signal(true);
  protected readonly jobs = signal<Job[]>([]);

  protected readonly isEmployer = computed(() => this.user()?.role === 'employer');
  protected readonly matchedCount = computed(() => {
    const free = this.availability();
    return this.jobs().filter((job) => matchingShifts(job.shifts, free).length > 0).length;
  });
  protected readonly verifiedCount = computed(
    () => this.jobs().filter((job) => job.verified).length,
  );

  constructor() {
    void this.load();
  }

  private async load(): Promise<void> {
    this.jobs.set((await this.jobService.getLatest(6)) ?? []);
    this.loading.set(false);
  }
}
