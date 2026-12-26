import JsonLd from '@/components/atoms/JsonLd';
import KsaPartnersBadge from '@/components/organisms/ksa/KsaPartnersBadge';
import KsaPartnersShell from '@/components/organisms/ksa/KsaPartnersShell';
import { KSA_PARTNERS } from '@/constants/ksaData';
import { resolveAssetSrc } from '@/lib/assets';
import { SITE_URL } from '@/lib/seo';
import type { KsaPartnerItem } from '@/types/ksa';

const CSS = `
  @keyframes ksa-mq-l { from { transform: translateX(0); } to { transform: translateX(-25%); } }
  @keyframes ksa-mq-r { from { transform: translateX(-25%); } to { transform: translateX(0); } }
  @keyframes ksa-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

  .ksa-mq-track { animation-duration: 38s; animation-timing-function: linear; animation-iteration-count: infinite; }
  .ksa-mq-toward-right { animation-name: ksa-mq-r; }
  .ksa-mq-toward-left { animation-name: ksa-mq-l; }
  .ksa-mq:hover .ksa-mq-track, .ksa-mq:focus-within .ksa-mq-track { animation-play-state: paused; }

  .ksa-mq-fade-l { -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 78%, transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 78%, transparent 100%); }
  .ksa-mq-fade-r { -webkit-mask-image: linear-gradient(270deg, transparent 0, #000 10%, #000 78%, transparent 100%); mask-image: linear-gradient(270deg, transparent 0, #000 10%, #000 78%, transparent 100%); }
  .ksa-mq-fade-b { -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%); }

  .ksa-mq-logo { transition: opacity .4s ease, transform .5s cubic-bezier(.2,.7,.2,1), filter .4s ease; }
  .ksa-mq-track:hover .ksa-mq-logo, .ksa-mq-track:focus-within .ksa-mq-logo { opacity: .38; }
  .ksa-mq-track .ksa-mq-logo:hover, .ksa-mq-track .ksa-mq-logo:focus-visible { opacity: 1; transform: translateY(-3px) scale(1.1); filter: drop-shadow(0 6px 18px rgba(179,179,179,.35)); }
  .ksa-mq-cap { opacity: 0; transform: translateY(4px); transition: opacity .35s ease, transform .35s ease; }
  .ksa-mq-logo:hover .ksa-mq-cap, .ksa-mq-logo:focus-visible .ksa-mq-cap { opacity: 1; transform: none; }

  .ksa-gold-line { background: linear-gradient(90deg, transparent, rgba(179,179,179,.25) 14%, #B3B3B3 34%, rgba(179,179,179,.5) 50%, #B3B3B3 66%, rgba(179,179,179,.25) 86%, transparent); background-size: 200% 100%; animation: ksa-shimmer 7s linear infinite; }

  @media (prefers-reduced-motion: reduce) {
    .ksa-mq-track { animation: none !important; transform: none !important; width: 100% !important; flex-wrap: wrap; justify-content: center; }
    .ksa-mq-dup { display: none !important; }
    .ksa-mq-fade-l, .ksa-mq-fade-r, .ksa-mq-fade-b { -webkit-mask-image: none; mask-image: none; }
    .ksa-gold-line { animation: none !important; }
  }
`;

const ksaPartnersJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Khater Sports Saudi Arabia Flagship Partners',
  itemListElement: KSA_PARTNERS.filter((p) => p.id !== 'flag' && p.id !== 'emblem').map(
    (partner, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Organization',
        name: partner.label,
        url: `${SITE_URL}/ksa#ksa-partners`,
      },
    })
  ),
};

function PartnerItem({
  p,
  dup,
  descriptiveAlt,
}: {
  p: KsaPartnerItem;
  dup: boolean;
  descriptiveAlt: boolean;
}) {
  return (
    <li
      className={`flex shrink-0 items-center ${dup ? 'ksa-mq-dup' : ''}`}
      aria-hidden={dup || undefined}
    >
      <div
        role={dup ? undefined : 'img'}
        aria-label={dup ? undefined : p.label}
        tabIndex={dup ? -1 : 0}
        className="ksa-mq-logo relative flex flex-col items-center px-7 pb-7 pt-4 outline-none lg:px-9"
      >
        <img
          src={resolveAssetSrc(p.src)}
          alt={descriptiveAlt && !dup ? `${p.label} — Khater Sports Saudi Arabia` : ''}
          draggable={false}
          loading="lazy"
          decoding="async"
          className={`${p.size} w-auto select-none object-contain`}
        />
        <span className="ksa-mq-cap pointer-events-none absolute bottom-1 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.2em] text-[#B3B3B3]">
          {p.label}
        </span>
      </div>
      <span
        aria-hidden="true"
        className="h-12 w-px shrink-0 bg-gradient-to-b from-transparent via-[#B3B3B3]/45 to-transparent"
      />
    </li>
  );
}

function Track({
  items,
  toward,
  fade,
  primaryTrack = false,
}: {
  items: KsaPartnerItem[];
  toward: 'left' | 'right';
  fade: string;
  primaryTrack?: boolean;
}) {
  return (
    <div data-reveal className={`overflow-hidden ${fade}`}>
      <ul className={`ksa-mq-track ksa-mq-toward-${toward} flex w-max items-center`}>
        {[0, 1, 2, 3].flatMap((set) =>
          items.map((p) => (
            <PartnerItem
              key={`${set}-${p.id}`}
              p={p}
              dup={set > 0}
              descriptiveAlt={primaryTrack && set === 0}
            />
          ))
        )}
      </ul>
    </div>
  );
}

export default function KsaPartnersRibbon() {
  const mirrored = [...KSA_PARTNERS].reverse();

  return (
    <KsaPartnersShell>
      <JsonLd data={ksaPartnersJsonLd} />
      <style>{CSS}</style>
      <h2 id="ksa-partners-title" className="sr-only">
        Khater Sports in Saudi Arabia: our partners and projects
      </h2>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_120%_at_50%_50%,#1d1d1f_0%,#0b0b0c_70%)]"
      />

      {/* top frame */}
      <div aria-hidden="true" className="h-2.5 bg-gradient-to-b from-[#4a0f17] to-[#1b0509]" />
      <div aria-hidden="true" className="ksa-gold-line h-px" />

      {/* desktop: tracks flow toward the centre badge from both sides */}
      <div
        dir="ltr"
        className="mx-auto hidden max-w-[1760px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center lg:grid"
      >
        <Track items={KSA_PARTNERS} toward="right" fade="ksa-mq-fade-l" primaryTrack />
        <KsaPartnersBadge />
        <Track items={mirrored} toward="left" fade="ksa-mq-fade-r" />
      </div>

      {/* mobile / tablet: badge on top, one scrolling row below */}
      <div dir="ltr" className="lg:hidden">
        <div className="flex justify-center">
          <KsaPartnersBadge />
        </div>
        <Track items={KSA_PARTNERS} toward="left" fade="ksa-mq-fade-b" />
      </div>

      {/* bottom frame */}
      <div aria-hidden="true" className="ksa-gold-line h-px" />
      <div aria-hidden="true" className="h-2.5 bg-gradient-to-t from-[#4a0f17] to-[#1b0509]" />
    </KsaPartnersShell>
  );
}
