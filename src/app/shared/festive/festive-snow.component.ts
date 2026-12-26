import { Component } from '@angular/core';

interface Snowflake {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  sway: string;
  crystal: boolean;
}

/** Hiệu ứng tuyết rơi dịu mắt toàn ứng dụng (chỉ dùng GPU transform, tôn trọng prefers-reduced-motion). */
@Component({
  selector: 'app-festive-snow',
  template: `
    <div class="snow-layer" aria-hidden="true">
      @for (flake of flakes; track $index) {
        @if (flake.crystal) {
          <svg
            class="flake flake--crystal"
            viewBox="0 0 24 24"
            fill="none"
            [style.left]="flake.left"
            [style.width.px]="flake.size"
            [style.height.px]="flake.size"
            [style.opacity]="flake.opacity"
            [style.animationDuration]="flake.duration"
            [style.animationDelay]="flake.delay"
            [style.--snow-sway]="flake.sway"
          >
            <path
              d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
        } @else {
          <span
            class="flake flake--dot"
            [style.left]="flake.left"
            [style.width.px]="flake.size"
            [style.height.px]="flake.size"
            [style.opacity]="flake.opacity"
            [style.animationDuration]="flake.duration"
            [style.animationDelay]="flake.delay"
            [style.--snow-sway]="flake.sway"
          ></span>
        }
      }
    </div>
  `,
  styles: `
    :host {
      pointer-events: none;
    }

    .snow-layer {
      position: fixed;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 999;
    }

    .flake {
      position: absolute;
      top: -24px;
      pointer-events: none;
      will-change: transform;
      animation-name: appSnowFall;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
    }

    .flake--dot {
      border-radius: 50%;
      background: rgba(13, 110, 110, 0.28);
      box-shadow: 0 0 6px rgba(255, 255, 255, 0.85);
    }

    .flake--crystal {
      color: rgba(13, 110, 110, 0.34);
    }

    :host-context(.ion-palette-dark) .flake--dot {
      background: rgba(255, 255, 255, 0.9);
      box-shadow: 0 0 8px rgba(255, 255, 255, 0.55);
    }

    :host-context(.ion-palette-dark) .flake--crystal {
      color: rgba(255, 248, 225, 0.65);
    }

    @media (prefers-reduced-motion: reduce) {
      .snow-layer {
        display: none;
      }
    }
  `,
})
export class FestiveSnow {
  protected readonly flakes: readonly Snowflake[] = [
    { left: '4%', size: 5, duration: '15s', delay: '-2s', opacity: 0.65, sway: '18px', crystal: false },
    { left: '11%', size: 12, duration: '21s', delay: '-11s', opacity: 0.55, sway: '-22px', crystal: true },
    { left: '18%', size: 4, duration: '13s', delay: '-5s', opacity: 0.5, sway: '14px', crystal: false },
    { left: '25%', size: 6, duration: '18s', delay: '-14s', opacity: 0.6, sway: '-16px', crystal: false },
    { left: '33%', size: 11, duration: '23s', delay: '-7s', opacity: 0.5, sway: '24px', crystal: true },
    { left: '41%', size: 4, duration: '14s', delay: '-9s', opacity: 0.45, sway: '-12px', crystal: false },
    { left: '49%', size: 5, duration: '19s', delay: '-3s', opacity: 0.55, sway: '20px', crystal: false },
    { left: '57%', size: 13, duration: '24s', delay: '-16s', opacity: 0.5, sway: '-24px', crystal: true },
    { left: '64%', size: 4, duration: '12s', delay: '-6s', opacity: 0.48, sway: '12px', crystal: false },
    { left: '72%', size: 6, duration: '17s', delay: '-12s', opacity: 0.62, sway: '-18px', crystal: false },
    { left: '79%', size: 11, duration: '22s', delay: '-4s', opacity: 0.52, sway: '20px', crystal: true },
    { left: '86%', size: 5, duration: '16s', delay: '-10s', opacity: 0.55, sway: '-14px', crystal: false },
    { left: '92%', size: 4, duration: '14s', delay: '-1s', opacity: 0.45, sway: '16px', crystal: false },
    { left: '96%', size: 10, duration: '20s', delay: '-13s', opacity: 0.48, sway: '-20px', crystal: true },
    { left: '14%', size: 5, duration: '16s', delay: '-15s', opacity: 0.42, sway: '15px', crystal: false },
    { left: '45%', size: 6, duration: '20s', delay: '-18s', opacity: 0.46, sway: '-15px', crystal: false },
    { left: '68%', size: 5, duration: '15s', delay: '-8s', opacity: 0.42, sway: '14px', crystal: false },
    { left: '89%', size: 6, duration: '19s', delay: '-17s', opacity: 0.48, sway: '-16px', crystal: false },
  ];
}
