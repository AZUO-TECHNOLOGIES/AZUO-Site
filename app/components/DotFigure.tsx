"use client";

import { Dots } from "./Dots";
import type { SHAPES } from "./shapes";

/** One shape from the home page's cloud, standing by itself. Drag it to turn it. */
type Props = { shape: (typeof SHAPES)[number]; label: string; held?: boolean };
export function DotFigure({ shape, label, held = false }: Props) {
  return (
    <div className="story figure" role="img" aria-label={label}>
      <div data-shape={shape} className="figure__room" />
      <Dots held={held} alone />
    </div>
  );
}
