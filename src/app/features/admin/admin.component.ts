import { Component, inject, signal } from '@angular/core';
import { IonButton, IonSelect, IonSelectOption } from '@ionic/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { SITE_THEMES, SiteTheme, SiteThemeService } from '../../core/theme/site-theme.service';
import { environment } from '../../../environments/environment';
import { VerificationRequest } from '../../models/verification.model';
import { ToastService } from '../../shared/toast/toast.service';
import { compressDocument } from '../verification/document-image';
import { VerificationService } from '../verification/verification.service';

@Component({
  selector: 'app-admin',
  imports: [TranslatePipe, IonButton, IonSelect, IonSelectOption],
  template: `
    <h1>{{ 'adminTitle' | translate }}</h1>
    <section class="app-card site-theme">
      <h2>{{ 'siteTheme' | translate }}</h2>
      <p>{{ 'siteThemeHint' | translate }}</p>
      <ion-select
        interface="popover"
        fill="outline"
        [attr.aria-label]="'siteTheme' | translate"
        [value]="siteTheme.theme()"
        [disabled]="savingTheme()"
        (ionChange)="chooseTheme($event.detail.value)"
      >
        @for (name of themes; track name) {
          <ion-select-option [value]="name">{{ 'siteTheme_' + name | translate }}</ion-select-option>
        }
      </ion-select>
    </section>
    <dialog #dialog class="reject-dialog" aria-labelledby="reject-title" (close)="rejecting.set(null)">
      @if (rejecting(); as item) {
        <h2 id="reject-title">{{ 'reject' | translate }}: {{ item.companyName }}</h2>
        <label>
          {{ 'rejectReason' | translate }} *
          <textarea #reason class="app-input" rows="4" maxlength="500" required></textarea>
        </label>
        <label>
          {{ 'rejectFile' | translate }}
          <input #file type="file" accept="image/*,.pdf" />
        </label>
        <div class="req-actions">
          <ion-button color="danger" [disabled]="busy()" (click)="confirmReject(reason.value, file, dialog)">
            {{ 'reject' | translate }}
          </ion-button>
          <ion-button fill="outline" (click)="dialog.close()">{{ 'close' | translate }}</ion-button>
        </div>
      }
    </dialog>
    <div class="admin-list">
      @for (item of items(); track item.uid) {
        <article class="app-card req-card">
          <div class="req-head">
            <div>
              <h2>{{ item.companyName }}</h2>
              <p class="tax-line">{{ 'taxCode' | translate }}: <strong>{{ item.taxCode }}</strong></p>
            </div>
            <span class="app-badge app-badge--warning">{{ 'statusPending' | translate }}</span>
          </div>

          @if (duplicates()[item.uid]; as names) {
            <p class="app-status-banner app-status-banner--danger">{{ 'duplicateTax' | translate: { names: names } }}</p>
          }

          <div class="lookup-row">
            @if (canLookup) {
              <ion-button fill="outline" size="small" [disabled]="busy()" (click)="lookup(item)">
                {{ 'lookupAuto' | translate }}
              </ion-button>
            }
            <a class="ext-link" href="https://tracuunnt.gdt.gov.vn/tcnnt/mstdn.jsp" target="_blank" rel="noopener">
              {{ 'lookupTax' | translate }} ↗
            </a>
          </div>

          @if (results()[item.uid]; as found) {
            <div class="app-status-banner app-status-banner--info lookup-result">
              <strong>{{ found.name }}</strong>
              <span>{{ found.address }}</span>
              <span>{{ found.status }}</span>
            </div>
          }

          <img class="license-img" [src]="item.image" [alt]="'license' | translate" />

          <div class="req-actions">
            <ion-button [disabled]="busy()" (click)="decide(item, true)">{{ 'approve' | translate }}</ion-button>
            <ion-button color="danger" fill="outline" [disabled]="busy()" (click)="openReject(item, dialog)">{{ 'reject' | translate }}</ion-button>
          </div>
        </article>
      } @empty {
        <p class="app-card empty-msg">{{ 'noRequests' | translate }}</p>
      }
    </div>
  `,
  styles: `
    .site-theme {
      max-width: 820px;
      margin-bottom: 16px;
    }
    .site-theme ion-select {
      max-width: 280px;
    }
    .reject-dialog {
      width: min(440px, 92vw);
      border: 1px solid var(--app-line);
      border-radius: 14px;
      background: var(--app-surface);
      color: var(--ion-text-color);
    }
    .reject-dialog::backdrop {
      background: rgba(0, 0, 0, 0.55);
    }
    .reject-dialog label {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 12px;
    }
    .admin-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 820px;
    }
    .req-card {
      display: flex;
      flex-direction: column;
      gap: 14px;
      animation: appPageEnter 0.36s var(--app-ease) both;
    }
    .req-head {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
    }
    .req-head h2 {
      margin: 0 0 4px;
      font-size: 1.125rem;
    }
    .tax-line {
      margin: 0;
      font-size: 0.875rem;
      color: var(--app-text-secondary);
    }
    .lookup-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
    }
    .ext-link {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--ion-color-primary);
      text-decoration: none;
    }
    .ext-link:hover {
      text-decoration: underline;
    }
    .lookup-result {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin: 0;
    }
    .license-img {
      max-width: 100%;
      max-height: 420px;
      object-fit: contain;
      border-radius: var(--app-radius);
      border: 1px solid var(--app-line);
      background: var(--ion-background-color);
    }
    .req-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .empty-msg {
      margin: 0;
      text-align: center;
      color: var(--app-text-muted);
    }
  `,
})
export class Admin {
  protected readonly siteTheme = inject(SiteThemeService);
  private readonly themeToast = inject(ToastService);
  protected readonly themes = SITE_THEMES;
  protected readonly savingTheme = signal(false);

  protected async chooseTheme(theme: SiteTheme): Promise<void> {
    if (theme === this.siteTheme.theme()) return;
    this.savingTheme.set(true);
    try {
      await this.siteTheme.save(theme);
    } catch {
      this.themeToast.error('siteThemeError');
    } finally {
      this.savingTheme.set(false);
    }
  }

  private readonly service = inject(VerificationService);
  private readonly toast = inject(ToastService);
  protected readonly items = signal<VerificationRequest[]>([]);
  protected readonly busy = signal(false);
  protected readonly duplicates = signal<Record<string, string>>({});
  protected readonly rejecting = signal<VerificationRequest | null>(null);

  protected readonly canLookup = Boolean(environment.taxLookupUrl);
  protected readonly results = signal<Record<string, { name: string; address: string; status: string }>>({});

  constructor() {
    void this.load();
  }

  protected async lookup(item: VerificationRequest): Promise<void> {
    this.busy.set(true);
    const found = await this.service.lookupTax(item.taxCode);
    if (found) this.results.update((all) => ({ ...all, [item.uid]: found }));
    else void this.toast.error('lookupFailed');
    this.busy.set(false);
  }

  protected async decide(item: VerificationRequest, approve: boolean): Promise<void> {
    this.busy.set(true);
    if (await this.service.decide(item, approve)) await this.load();
    this.busy.set(false);
  }

  protected openReject(item: VerificationRequest, dialog: HTMLDialogElement): void {
    this.rejecting.set(item);
    dialog.showModal();
  }

  protected async confirmReject(reason: string, input: HTMLInputElement, dialog: HTMLDialogElement): Promise<void> {
    const item = this.rejecting();
    const rejectReason = reason.trim();
    if (!item || !rejectReason) {
      void this.toast.error('rejectReasonRequired');
      return;
    }
    this.busy.set(true);
    try {
      const file = input.files?.[0];
      const attachment = file ? await this.readFile(file) : '';
      if (await this.service.decide(item, false, { rejectReason, attachment, attachmentName: file?.name ?? '' })) {
        dialog.close();
        await this.load();
      }
    } catch (error) {
      console.error(error);
      void this.toast.error('rejectFileInvalid');
    }
    this.busy.set(false);
  }

  /** Ảnh được thu nhỏ; tệp khác phải đủ nhỏ để vừa một tài liệu Firestore (1 MiB). */
  private readFile(file: File): Promise<string> {
    if (file.type.startsWith('image/')) return compressDocument(file);
    if (file.size > 600_000) return Promise.reject(new Error('fileTooLarge'));
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  private async load(): Promise<void> {
    try {
      const items = await this.service.pending();
      this.items.set(items);
      const found = await Promise.all(
        items.map(async (item) => [item.uid, (await this.service.duplicates(item)).join(', ')]),
      );
      this.duplicates.set(Object.fromEntries(found.filter(([, names]) => names)));
    } catch (error) {
      console.error(error);
      void this.toast.error('verificationLoadError');
    }
  }
}
