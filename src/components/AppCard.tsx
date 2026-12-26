import './AppCard.css';
import { getCustomDescription, getCustomTitle, getProposalUrl } from '../data/proposals';

export interface RepoData {
  id: string;
  name: string;
  description: string;
  homepage: string;
  languages: string[];
  stars: number;
}

interface AppCardProps {
  app: RepoData;
}

const AndroidIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.523 15.341a.999.999 0 1 1-.001-1.999.999.999 0 0 1 .001 1.999m-11.046 0a.999.999 0 1 1-.001-1.999.999.999 0 0 1 .001 1.999m11.405-6.02 1.997-3.459a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152l-2.022 3.503A12.303 12.303 0 0 0 12 7.8c-1.855 0-3.611.408-5.137 1.15L4.841 5.447a.417.417 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.459C2.688 11.186.343 14.658 0 18.761h24c-.343-4.103-2.688-7.575-6.118-9.44" />
  </svg>
);

const AppleIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.14-.98.04-2.17.65-2.87 1.47-.63.73-1.18 1.91-1.03 3.03 1.1.08 2.21-.53 2.89-1.36" />
  </svg>
);

const detectMobilePlatforms = (languages: string[], description: string) => {
  const langs = new Set(languages.map((l) => l.toLowerCase()));
  const desc = description.toLowerCase();

  const isCrossPlatform =
    langs.has('dart') ||
    /\b(flutter|capacitor|react native|expo|ionic)\b/.test(desc);

  const hasAndroid =
    isCrossPlatform ||
    langs.has('kotlin') ||
    /\b(android|apk)\b/.test(desc);

  const hasIOS =
    isCrossPlatform ||
    langs.has('swift') ||
    langs.has('objective-c') ||
    /\b(ios|iphone|ipad|swiftui)\b/.test(desc);

  return { hasAndroid, hasIOS };
};

const AppCard = ({ app }: AppCardProps) => {
  const proposalUrl = getProposalUrl(app.name);
  const displayName = getCustomTitle(app.name);
  const displayDescription = getCustomDescription(app.name) || app.description;
  const { hasAndroid, hasIOS } = detectMobilePlatforms(app.languages, displayDescription || '');

  return (
    <div className="glass-strong hover-lift" style={{ borderRadius: '2rem', padding: '2rem', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', transition: 'all 0.4s' }}>
      
      {/* Inner hover glow */}
      <div className="absolute-glow" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, var(--neon-blue), var(--quantum-purple))', opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none', zIndex: 0 }}></div>

      <div style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span className="glass" style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 1rem', borderRadius: '9999px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--neon-blue)' }}>
            {app.languages[0] || 'Code'}
          </span>
          {(hasAndroid || hasIOS) && (
            <span className="mobile-platform-badge" title={`Mobile App: ${[hasAndroid && 'Android', hasIOS && 'iOS'].filter(Boolean).join(' & ')}`}>
              {hasAndroid && <span className="platform-icon platform-android" aria-label="Android"><AndroidIcon /></span>}
              {hasIOS && <span className="platform-icon platform-apple" aria-label="Apple iOS"><AppleIcon /></span>}
            </span>
          )}
        </div>
        <div className="gradient-modern neon-glow-blue hover-lift" style={{ width: '3rem', height: '3rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.25rem', flexShrink: 0 }}>
          {displayName.charAt(0).toUpperCase()}
        </div>
      </div>
      
      <h3 className="neon-text-blue" style={{ position: 'relative', zIndex: 10, fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem', transition: 'all 0.3s', minHeight: '3rem' }}>
        {displayName}
      </h3>
      <p style={{ position: 'relative', zIndex: 10, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, flexGrow: 1 }}>{displayDescription}</p>
      
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.5rem' }}>
        {app.languages.map(lang => (
          <span key={lang} className="glass" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', padding: '0.25rem 0.75rem', borderRadius: '4px' }}>{lang}</span>
        ))}
      </div>
      
      <div style={{ position: 'relative', zIndex: 10, marginTop: '2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
        {app.homepage && <a href={app.homepage} target="_blank" rel="noopener noreferrer" className="gradient-modern neon-glow-purple hover-lift" style={{ padding: '0.75rem 1.5rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>Live App</a>}
        {proposalUrl && <a href={proposalUrl} target="_blank" rel="noopener noreferrer" className="glass hover-lift neon-glow-blue app-card-btn" style={{ padding: '0.75rem 1.5rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none', color: 'var(--neon-blue)', border: '1px solid var(--neon-blue)' }}>Project presentation</a>}
      </div>
    </div>
  );
};

export default AppCard;
