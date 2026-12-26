import { Component } from '@angular/core';

interface LightBulb {
  left: string;
  top: string;
  color: string;
  glow: string;
  delay: string;
  duration: string;
}

/** Dây đèn Noel tối giản dạng micro-bulb ấm áp gắn ở mép trên hero/banner. */
@Component({
  selector: 'app-festive-lights',
  template: `
    <div class="lights-bar" aria-hidden="true">
      <svg class="wire" viewBox="0 0 1000 32" preserveAspectRatio="none" fill="none">
        <path
          d="M0 4 Q125 26 250 8 T500 8 T750 8 T1000 4"
          stroke="rgba(255,255,255,0.22)"
          stroke-width="1.2"
        />
      </svg>
      @for (bulb of bulbs; track $index) {
        <span
          class="bulb"
          [style.left]="bulb.left"
          [style.top]="bulb.top"
          [style.background]="bulb.color"
          [style.boxShadow]="'0 0 10px 2px ' + bulb.glow"
          [style.animationDelay]="bulb.delay"
          [style.animationDuration]="bulb.duration"
        ></span>
      }
    </div>
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0 0 auto 0;
      height: 32px;
      pointer-events: none;
      z-index: 2;
      overflow: hidden;
    }

    .lights-bar {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .wire {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }

    .bulb {
      position: absolute;
      width: 6px;
      height: 6px;
      margin-left: -3px;
      border-radius: 50%;
      animation-name: appTwinkle;
      animation-timing-function: ease-in-out;
      animation-iteration-count: infinite;
      will-change: opacity, transform;
    }

    @media (prefers-reduced-motion: reduce) {
      .bulb {
        animation: none;
        opacity: 0.9;
      }
    }
  `,
})
export class FestiveLights {
  protected readonly bulbs: readonly LightBulb[] = [
    { left: '5%', top: '8px', color: '#ffd97d', glow: 'rgba(255, 217, 125, 0.72)', delay: '0s', duration: '2.6s' },
    { left: '12.5%', top: '14px', color: '#fb7185', glow: 'rgba(251, 113, 133, 0.65)', delay: '0.6s', duration: '3.1s' },
    { left: '20%', top: '12px', color: '#f8fafc', glow: 'rgba(248, 250, 252, 0.6)', delay: '1.1s', duration: '2.8s' },
    { left: '29%', top: '5px', color: '#5eead4', glow: 'rgba(94, 234, 212, 0.65)', delay: '0.3s', duration: '3.4s' },
    { left: '38%', top: '2px', color: '#ffd97d', glow: 'rgba(255, 217, 125, 0.72)', delay: '1.5s', duration: '2.7s' },
    { left: '47%', top: '5px', color: '#fb7185', glow: 'rgba(251, 113, 133, 0.65)', delay: '0.9s', duration: '3.2s' },
    { left: '56%', top: '11px', color: '#f8fafc', glow: 'rgba(248, 250, 252, 0.6)', delay: '0.2s', duration: '2.9s' },
    { left: '65%', top: '13px', color: '#ffd97d', glow: 'rgba(255, 217, 125, 0.72)', delay: '1.2s', duration: '3.3s' },
    { left: '74%', top: '7px', color: '#5eead4', glow: 'rgba(94, 234, 212, 0.65)', delay: '0.5s', duration: '2.6s' },
    { left: '83%', top: '3px', color: '#fb7185', glow: 'rgba(251, 113, 133, 0.65)', delay: '1.4s', duration: '3s' },
    { left: '91%', top: '4px', color: '#ffd97d', glow: 'rgba(255, 217, 125, 0.72)', delay: '0.8s', duration: '2.8s' },
  ];
}
