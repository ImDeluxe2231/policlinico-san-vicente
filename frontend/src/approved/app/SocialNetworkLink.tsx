import SocialMark from '../../SocialMark'
import WhatsAppMark from '../../WhatsAppMark'
import './social-network-icons.css'
import {OFFICIAL_WHATSAPP} from '../contactConfig'

export type SocialNetwork = 'youtube' | 'facebook' | 'instagram' | 'linkedin' | 'tiktok' | 'whatsapp'

export const OFFICIAL_SOCIAL_LINKS: readonly [SocialNetwork, string, string][] = [
  ['facebook', 'Facebook', 'https://www.facebook.com/SANVICENTEPOLICLINICO'],
  ['instagram', 'Instagram', 'https://www.instagram.com/sanvicentecanete/?hl=es-la'],
  ['whatsapp', 'WhatsApp', `https://wa.me/${OFFICIAL_WHATSAPP}`],
  ['tiktok', 'TikTok', 'https://www.tiktok.com/@policlinicosv'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/company/policlinico-san-vicente/about/'],
  ['youtube', 'YouTube', 'https://www.youtube.com/channel/UCQIV_53UPK0oj60tCZ-Q7yw'],
]

function NetworkMark({name}: {name: SocialNetwork}) {
  if (name === 'facebook' || name === 'instagram' || name === 'youtube') return <SocialMark name={name} />
  if (name === 'whatsapp') return <WhatsAppMark />
  if (name === 'linkedin') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.37 24H.39V7.98h4.98V24ZM2.88 5.79a2.89 2.89 0 1 1 .02-5.78 2.89 2.89 0 0 1-.02 5.78ZM24 24h-4.97v-7.79c0-1.86-.04-4.25-2.59-4.25-2.59 0-2.99 2.02-2.99 4.12V24H8.48V7.98h4.77v2.19h.07c.66-1.26 2.29-2.59 4.71-2.59 5.04 0 5.97 3.32 5.97 7.63V24Z" /></svg>
  return <svg viewBox="-1 -1 18 18" aria-hidden="true">
    <path fill="#25f4ee" transform="translate(-.45 -.25)" d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.39 13.797 4 15 4v2.06c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
    <path fill="#fe2c55" transform="translate(.45 .25)" d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.39 13.797 4 15 4v2.06c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
    <path fill="white" d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.39 13.797 4 15 4v2.06c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
  </svg>
}

export default function SocialNetworkLink({name, label, href}: {name: SocialNetwork; label: string; href?: string}) {
  const mark = <NetworkMark name={name} />
  return href
    ? <a className="sv-social-link" data-social={name} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>{mark}</a>
    : <button className="sv-social-link" data-social={name} type="button" disabled aria-label={`${label}: enlace pendiente`} title={`${label} · enlace oficial próximamente`}>{mark}</button>
}
