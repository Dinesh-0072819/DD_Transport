/** Keep custom settings logos while updating the original default mark. */
export function publicBrandLogo(logoUrl?: string): string {
  return !logoUrl || logoUrl === '/images/dd_logo.jpg'
    ? '/images/dd-logo-bright-gold-blue.png'
    : logoUrl;
}
