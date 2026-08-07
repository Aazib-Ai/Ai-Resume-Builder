declare module "next" {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type Metadata = any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type NextConfig = any;
}

declare module "next/*";

declare module "next/types.js" {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type ResolvingMetadata = any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type ResolvingViewport = any;
}

declare module "next/server.js" {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type NextRequest = any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type NextResponse = any;
}

declare module "next/server" {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type NextRequest = any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export const NextResponse: any;
}
