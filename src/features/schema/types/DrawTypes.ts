export type DrawFormat = "mermaid" | "markdown" | "html";

export const DRAW_LAYOUTS = ["elk", "dagre"] as const;
export type DrawLayout = (typeof DRAW_LAYOUTS)[number];

export const DRAW_LOOKS = ["classic", "neo"] as const;
export type DrawLook = (typeof DRAW_LOOKS)[number];

export type DrawOptions = {
  output?: string;
  format?: DrawFormat;
  prefix?: string;
  ignore?: string[];
  fontSize?: number;
  /** Mermaid layout engine. Default: elk */
  layout?: DrawLayout;
  /** Mermaid look: classic (flat) or neo (Mermaid 12 default). Default: classic */
  look?: DrawLook;
};

export type CLI_DrawType = DrawOptions;
