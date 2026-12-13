export const BRAND_TOKENS = {
  dominant: '#6C5CE7', // Primary brand purple
  secondary: '#A29BFE', // Soft lilac secondary
  accent: '#F8F9FA', // Crisp white/light accent
  bgPage: '#F8F9FA',
  surfaceCard: '#FFFFFF',
  textDark: '#2D3748',
  textMuted: '#4A5568',
  primaryDark: '#5B4BE2'
};

export function getBrandStyles() {
  return {
    bgDominant: { backgroundColor: BRAND_TOKENS.dominant },
    bgSecondary: { backgroundColor: BRAND_TOKENS.secondary },
    bgAccent: { backgroundColor: BRAND_TOKENS.accent },
    textDominant: { color: BRAND_TOKENS.dominant },
    textSecondary: { color: BRAND_TOKENS.secondary },
    borderColor: { borderColor: '#E2E8F0' }
  };
}
