import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { CookieConsent } from './cookie-consent';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <CookieConsent />
    </div>
  );
}
