import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { doc, Firestore, onSnapshot, setDoc } from '@angular/fire/firestore';

/** Thêm sự kiện mới: thêm tên vào đây, bản dịch siteTheme_<tên> và CSS html[data-event='<tên>']. */
export const SITE_THEMES = ['default', 'noel'] as const;
export type SiteTheme = (typeof SITE_THEMES)[number];

/** Theme chung cho mọi người dùng, do admin chọn, lưu ở settings/site. */
@Service()
export class SiteThemeService {
  private readonly firestore = inject(Firestore);
  private readonly root = inject(DOCUMENT).documentElement;
  private readonly ref = doc(this.firestore, 'settings/site');
  readonly theme = signal<SiteTheme>('default');

  constructor() {
    this.apply(this.root.dataset['event']);
    onSnapshot(this.ref, {
      next: (snapshot) => this.apply(snapshot.data()?.['theme']),
      error: () => {
        // Không đọc được: giữ theme đang dùng.
      },
    });
  }

  save(theme: SiteTheme): Promise<void> {
    return setDoc(this.ref, { theme });
  }

  private apply(value: unknown): void {
    const theme = SITE_THEMES.find((t) => t === value) ?? 'default';
    this.theme.set(theme);
    this.root.dataset['event'] = theme;
    try {
      localStorage.setItem('siteTheme', theme);
    } catch {
      // Trình duyệt chặn lưu trữ: bỏ qua.
    }
  }
}
