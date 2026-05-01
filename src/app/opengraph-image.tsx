import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0a0a0a',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          position: 'relative',
        }}
      >
        <div style={{ width: '56px', height: '4px', background: '#ffffff', marginBottom: '44px' }} />

        <div
          style={{
            fontSize: '88px',
            fontWeight: '700',
            color: '#ffffff',
            letterSpacing: '-3px',
            lineHeight: '1',
            marginBottom: '20px',
          }}
        >
          Oussema
        </div>

        <div
          style={{
            fontSize: '34px',
            fontWeight: '400',
            color: '#777777',
          }}
        >
          Full-Stack Developer · Tunisia
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            left: '80px',
            right: '80px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: '22px', color: '#444444' }}>
            Web Apps · ERPs · Automation
          </div>
          <div style={{ fontSize: '22px', color: '#444444' }}>
            Available for freelance
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
