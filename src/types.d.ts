import 'react';

declare module 'react' {
  interface CSSProperties {
    // Allow CSS custom properties in style={{ '--x': 1 }}
    [key: `--${string}`]: string | number | undefined;
  }
}
