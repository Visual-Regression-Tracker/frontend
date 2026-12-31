import { type RefObject, useLayoutEffect } from "react";
import type Konva from "konva";

export function useLayerResolution(
  layerRef: RefObject<Konva.Layer | null>,
  scale: number,
) {
  useLayoutEffect(() => {
    const layer = layerRef.current;

    if (!layer) {
      return;
    }

    // Chromium 160 drops thin strokes when CSS shrinks a canvas, so the bitmap is shrunk here
    const ratio = window.devicePixelRatio * Math.min(scale, 1);
    const canvas = layer.getCanvas();

    if (canvas.getPixelRatio() !== ratio) {
      canvas.setPixelRatio(ratio);
      layer.drawScene();
    }
  });
}
