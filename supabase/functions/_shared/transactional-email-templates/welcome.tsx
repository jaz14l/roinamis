import * as React from 'npm:react@18.3.1'
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const LOGO_URL = 'https://roinamis.com/roinamis-wave-line.png'

const Email = () => (
  <Html lang="en" dir="ltr">
    <Head>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap');
      `}</style>
    </Head>
    <Preview>welcome to roinamis.</Preview>
    <Body style={main}>
      <Container style={container}>
        <Img
          src={LOGO_URL}
          alt="roinamis wave logo"
          width={240}
          style={logoImg}
        />
        <Text style={wordmark}>roinamis</Text>

        <Heading style={h1}>you're in.</Heading>

        <Text style={text}>
          thanks for signing up. we'll share what's taking shape and let you
          know when the first release is ready.
        </Text>

        <Section style={rule} />

        <Text style={line}>i am more than they see.</Text>

        <Text style={footer}>
          <Link
            href="https://www.instagram.com/roinamis/?hl=en"
            style={footerLink}
          >
            Instagram
          </Link>
          <span style={footerSep}>·</span>
          <Link href="https://www.tiktok.com/@roinamis" style={footerLink}>
            TikTok
          </Link>
        </Text>

        <Text style={contact}>
          questions? email us at roinamis@gmail.com. please do not reply to
          this email.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: "you're in.",
  displayName: 'Welcome email',
  previewData: {},
} satisfies TemplateEntry

const main = {
  backgroundColor: '#ffffff',
  fontFamily: "'DM Sans', Arial, sans-serif",
  color: '#141414',
  padding: '32px 0',
}

const container = {
  margin: '0 auto',
  maxWidth: '520px',
  backgroundColor: '#e9e7e0',
  padding: '56px 36px 40px',
}

const logoImg = {
  display: 'block' as const,
  margin: '0 auto 14px',
  maxWidth: '100%',
  height: 'auto',
}

const wordmark = {
  margin: '0 0 72px',
  textAlign: 'center' as const,
  fontFamily: "'DM Mono', 'Courier New', monospace",
  fontSize: '11px',
  letterSpacing: '0.22em',
  textTransform: 'lowercase' as const,
  color: 'rgba(20,20,20,0.6)',
}

const h1 = {
  margin: '0 0 24px',
  fontFamily: "'Archivo Black', 'Arial Black', Arial, sans-serif",
  fontSize: '40px',
  fontWeight: 400 as const,
  lineHeight: '1',
  letterSpacing: '-0.05em',
  textTransform: 'lowercase' as const,
  color: '#141414',
}

const text = {
  margin: '0 0 8px',
  fontSize: '16px',
  lineHeight: '1.7',
  letterSpacing: '-0.01em',
  color: 'rgba(20,20,20,0.78)',
}

const rule = {
  borderTop: '1px solid rgba(20,20,20,0.18)',
  margin: '44px 0 20px',
}

const line = {
  margin: '0 0 40px',
  fontFamily: "'DM Mono', 'Courier New', monospace",
  fontSize: '11px',
  letterSpacing: '0.16em',
  textTransform: 'lowercase' as const,
  color: 'rgba(20,20,20,0.72)',
}

const footer = {
  margin: '0 0 14px',
  fontFamily: "'DM Mono', 'Courier New', monospace",
  fontSize: '10px',
  letterSpacing: '0.1em',
  textTransform: 'lowercase' as const,
  color: 'rgba(20,20,20,0.5)',
}

const footerLink = {
  color: 'rgba(20,20,20,0.6)',
  textDecoration: 'none',
}

const footerSep = {
  margin: '0 8px',
  color: 'rgba(20,20,20,0.35)',
}

const contact = {
  margin: '0',
  fontFamily: "'DM Mono', 'Courier New', monospace",
  fontSize: '9px',
  letterSpacing: '0.04em',
  lineHeight: '1.6',
  textTransform: 'lowercase' as const,
  color: 'rgba(20,20,20,0.42)',
}
