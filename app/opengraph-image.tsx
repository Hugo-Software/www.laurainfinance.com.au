import { ImageResponse } from 'next/og';

export const alt = 'Laura in Finance — Mortgage Broker in Woodlands, Perth WA';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          backgroundColor: '#1C2B29',
          color: '#F5F1EA',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 72, lineHeight: 1, letterSpacing: '-0.01em' }}>
          Laura in Finance
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 24,
            fontSize: 28,
            color: '#C9D1CE',
            fontFamily: 'sans-serif',
          }}
        >
          Mortgage Broker · Woodlands, Perth WA
        </div>
      </div>
    ),
    { ...size }
  );
}
