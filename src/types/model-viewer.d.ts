import type * as React from "react";

type ModelViewerJSX = React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
  src?: string | undefined;
  alt?: string | undefined;
  poster?: string | undefined;
  loading?: "auto" | "lazy" | "eager" | undefined;
  reveal?: "auto" | "interaction" | "manual" | undefined;
  "auto-rotate"?: boolean | string | undefined;
  "auto-rotate-delay"?: number | string | undefined;
  "rotation-per-second"?: string | undefined;
  "camera-controls"?: boolean | string | undefined;
  "disable-pan"?: boolean | string | undefined;
  "disable-zoom"?: boolean | string | undefined;
  "disable-tap"?: boolean | string | undefined;
  "touch-action"?: string | undefined;
  "camera-orbit"?: string | undefined;
  "camera-target"?: string | undefined;
  "field-of-view"?: string | undefined;
  "min-camera-orbit"?: string | undefined;
  "max-camera-orbit"?: string | undefined;
  "min-field-of-view"?: string | undefined;
  "max-field-of-view"?: string | undefined;
  "shadow-intensity"?: number | string | undefined;
  "shadow-softness"?: number | string | undefined;
  exposure?: number | string | undefined;
  "environment-image"?: string | undefined;
  "skybox-image"?: string | undefined;
  "interaction-prompt"?: "auto" | "when-focused" | "none" | undefined;
  ar?: boolean | string | undefined;
  "ar-modes"?: string | undefined;
  "ar-scale"?: string | undefined;
  seamless?: boolean | string | undefined;
  style?: React.CSSProperties | undefined;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerJSX;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerJSX;
    }
  }
}

export {};
