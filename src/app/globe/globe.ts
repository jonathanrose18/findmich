import {
  Component,
  ChangeDetectionStrategy,
  input,
  viewChild,
  ElementRef,
  OnDestroy,
  afterNextRender,
  effect,
  signal,
  computed,
} from '@angular/core';
import createGlobe from 'cobe';

const EASING = 0.05;
const THRESHOLD = 0.0001;

@Component({
  selector: 'app-globe',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="width: min(400px, 100%); aspect-ratio: 1; margin: 0 auto;">
      <canvas
        #globeCanvas
        role="img"
        [attr.aria-label]="ariaLabel()"
        style="width: 100%; height: 100%; opacity: 0; transition: opacity 1.2s ease;"
      ></canvas>
    </div>
  `,
})
export class GlobeComponent implements OnDestroy {
  lat = input<number | null>(null);
  lon = input<number | null>(null);
  label = input('');

  ariaLabel = computed(() => {
    const l = this.label();
    return l ? `Interaktiver Globus – ${l}` : 'Interaktiver Globus';
  });

  private canvasRef = viewChild<ElementRef<HTMLCanvasElement>>('globeCanvas');
  private globe: ReturnType<typeof createGlobe> | null = null;
  private animationId = 0;
  private currentPhi = 0;
  private currentTheta = 0.2;
  private destroyed = false;
  private viewReady = signal(false);

  constructor() {
    afterNextRender(() => {
      this.viewReady.set(true);
    });

    effect(() => {
      if (!this.viewReady()) return;
      this.createGlobe(this.lat(), this.lon());
    });
  }

  private createGlobe(lat: number | null, lon: number | null) {
    const canvas = this.canvasRef()?.nativeElement;
    if (!canvas) return;

    cancelAnimationFrame(this.animationId);
    this.globe?.destroy();
    this.globe = null;

    const hasLocation = lat !== null && lon !== null;
    const targetPhi = hasLocation ? -(lon! * Math.PI) / 180 - Math.PI / 2 : this.currentPhi;
    const targetTheta = hasLocation ? (lat! * Math.PI) / 180 : this.currentTheta;

    if (hasLocation) {
      this.currentPhi = targetPhi - 0.15;
      this.currentTheta = targetTheta - 0.04;
    }

    const size = canvas.offsetWidth || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    this.globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi: this.currentPhi,
      theta: this.currentTheta,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.3, 0.3, 0.3],
      markerColor: [0.2, 0.4, 1],
      glowColor: [0.1, 0.1, 0.3],
      markers: hasLocation ? [{ location: [lat!, lon!], size: 0.05 }] : [],
    });

    canvas.style.opacity = '1';

    if (hasLocation) {
      this.easeToTarget(targetPhi, targetTheta);
    } else {
      this.spin();
    }
  }

  private easeToTarget(targetPhi: number, targetTheta: number) {
    if (this.destroyed) return;
    const dPhi = targetPhi - this.currentPhi;
    const dTheta = targetTheta - this.currentTheta;

    if (Math.abs(dPhi) > THRESHOLD || Math.abs(dTheta) > THRESHOLD) {
      this.currentPhi += dPhi * EASING;
      this.currentTheta += dTheta * EASING;
      this.globe?.update({ phi: this.currentPhi, theta: this.currentTheta });
      this.animationId = requestAnimationFrame(() => this.easeToTarget(targetPhi, targetTheta));
    } else {
      this.globe?.update({ phi: targetPhi, theta: targetTheta });
    }
  }

  private spin() {
    if (this.destroyed) return;
    this.currentPhi += 0.005;
    this.globe?.update({ phi: this.currentPhi });
    this.animationId = requestAnimationFrame(() => this.spin());
  }

  ngOnDestroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.animationId);
    this.globe?.destroy();
  }
}
