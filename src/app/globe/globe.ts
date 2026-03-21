import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import createGlobe from 'cobe';

@Component({
  selector: 'app-globe',
  standalone: true,
  template: `<canvas
    #globeCanvas
    width="1200"
    height="1200"
    style="width: 600px; height: 600px;"
  ></canvas>`,
})
export class GlobeComponent implements AfterViewInit, OnDestroy {
  @ViewChild('globeCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private globe: any;
  private phi = 0;
  private animationId = 0;

  ngAfterViewInit() {
    this.globe = createGlobe(this.canvasRef.nativeElement, {
      devicePixelRatio: 2,
      width: 1200,
      height: 1200,
      phi: 0,
      theta: 0.2,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.3, 0.3, 0.3],
      markerColor: [0.2, 0.4, 1],
      glowColor: [0.1, 0.1, 0.3],
      markers: [
        { location: [37.78, -122.44], size: 0.03 },
        { location: [52.52, 13.405], size: 0.03 }, // Berlin
        { location: [35.68, 139.65], size: 0.03 }, // Tokyo
      ],
    });
    this.animate();
  }

  private animate() {
    this.phi += 0.005;
    this.globe.update({ phi: this.phi });
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animationId);
    this.globe?.destroy();
  }
}
