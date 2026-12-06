import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

const avatarSrc = readFile(join(process.cwd(), 'public', 'assets', 'profile-avatar.webp')).then(
  (avatar) => `data:image/webp;base64,${avatar.toString('base64')}`
);

export async function createPortfolioShareImage() {
  const resolvedAvatarSrc = await avatarSrc;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: 38,
          background: 'radial-gradient(circle at 85% 12%, #18202a 0%, #090a0d 48%, #050506 100%)',
          color: '#f0e9dc',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '1px solid rgba(238, 230, 215, 0.16)',
            borderRadius: 18,
            background: 'rgba(9, 10, 13, 0.82)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: 66,
              padding: '0 34px',
              borderBottom: '1px solid rgba(238, 230, 215, 0.12)',
            }}
          >
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 26 }}>Ankit Pandey</div>
            <div style={{ display: 'flex', gap: 28, color: 'rgba(240, 233, 220, 0.62)', fontSize: 15 }}>
              <span>Projects</span>
              <span>Experience</span>
              <span>Contact</span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flex: 1,
              alignItems: 'center',
              gap: 48,
              padding: '36px 54px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div
                style={{
                  color: '#d8a24a',
                  fontSize: 15,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                }}
              >
                Full-stack developer · Pune, India
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  marginTop: 22,
                  fontFamily: 'Georgia, serif',
                  fontSize: 43,
                  lineHeight: 1.08,
                }}
              >
                <div>I build products.</div>
                <div>Life? Still in</div>
                <div>debugging mode.</div>
              </div>
              <div
                style={{
                  maxWidth: 520,
                  marginTop: 18,
                  color: 'rgba(240, 233, 220, 0.62)',
                  fontSize: 17,
                  lineHeight: 1.45,
                }}
              >
                Thoughtful full-stack projects, polished interfaces, and tools built for real people.
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24 }}>
                <div
                  style={{
                    padding: '11px 17px',
                    borderRadius: 24,
                    background: '#f0e9dc',
                    color: '#090a0d',
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  Explore projects ↗
                </div>
                <div style={{ color: 'rgba(240, 233, 220, 0.72)', fontSize: 14 }}>About Ankit</div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: 310,
                padding: 24,
                border: '1px solid rgba(238, 230, 215, 0.14)',
                borderRadius: 16,
                background: 'rgba(255, 255, 255, 0.035)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                {/* Satori needs a plain img for embedded data URI assets. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolvedAvatarSrc}
                  alt=""
                  width={82}
                  height={82}
                  style={{ borderRadius: 41, objectFit: 'cover' }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 23 }}>Ankit Pandey</div>
                  <div style={{ color: 'rgba(240, 233, 220, 0.58)', fontSize: 13 }}>Building products</div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 24,
                  paddingTop: 19,
                  borderTop: '1px solid rgba(238, 230, 215, 0.12)',
                  color: 'rgba(240, 233, 220, 0.48)',
                  fontSize: 12,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                }}
              >
                Tech stack
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginTop: 14 }}>
                {['TypeScript', 'React', 'Next.js', 'Python', 'Supabase', 'Three.js'].map((skill) => (
                  <div
                    key={skill}
                    style={{
                      padding: '8px 11px',
                      border: '1px solid rgba(238, 230, 215, 0.14)',
                      borderRadius: 18,
                      color: 'rgba(240, 233, 220, 0.78)',
                      fontSize: 12,
                    }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              height: 42,
              padding: '0 34px',
              borderTop: '1px solid rgba(238, 230, 215, 0.1)',
              color: 'rgba(240, 233, 220, 0.42)',
              fontSize: 12,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            Selected work · Experience · Let&apos;s build something
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
