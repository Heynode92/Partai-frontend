import logo from '../assets/partai-icon.png';

export const branding = {
  logo,
  name: import.meta.env.VITE_SITE_NAME?.trim() || 'PKB',
  organizationName: import.meta.env.VITE_ORGANIZATION_NAME?.trim() || 'Partai Kebangkitan Bangsa',
  tagline: import.meta.env.VITE_SITE_TAGLINE?.trim() || 'Partai Kebangkitan Bangsa',
};
