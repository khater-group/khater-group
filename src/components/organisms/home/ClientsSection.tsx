import type { CSSProperties } from 'react';
import { CLIENTS_DATA } from '@/constants/clientsData';
import { getTranslations } from '@/constants/translations';
import {
  ClientTileTrigger,
  ClientsModalProvider,
} from '@/components/organisms/home/ClientsModalProvider';
import { resolveAssetSrc } from '@/lib/assets';
import { getServerLang } from '@/lib/i18n-server';
import type { ClientProfile } from '@/types/clients';

const ROWS = [
  { anim: 'animate-marquee-left', duration: 60 },
  { anim: 'animate-marquee-right', duration: 75 },
  { anim: 'animate-marquee-left', duration: 65 },
];

function LogoTile({
  client,
  hidden = false,
}: {
  client: ClientProfile;
  hidden?: boolean;
}) {
  return (
    <li aria-hidden={hidden || undefined} className="group mr-4 shrink-0 md:mr-5">
      <ClientTileTrigger client={client} hidden={hidden}>
        <div
          title={hidden ? undefined : `${client.name} — View delivered projects`}
          className="grid h-24 w-24 place-items-center overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-black/30 group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] sm:h-28 sm:w-28 md:h-32 md:w-32"
        >
          <img
            src={resolveAssetSrc(client.logo)}
            alt={hidden ? '' : client.name}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-contain opacity-70 grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
          />
        </div>
      </ClientTileTrigger>
    </li>
  );
}

function MarqueeRow({
  clients,
  anim,
  duration,
}: {
  clients: ClientProfile[];
  anim: string;
  duration: number;
}) {
  return (
    <div
      dir="ltr"
      className="group/row relative overflow-hidden py-3 [-webkit-mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]"
    >
      <ul
        className={`flex w-max will-change-transform group-hover/row:[animation-play-state:paused] motion-reduce:animate-none ${anim}`}
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}
      >
        {clients.map((client) => (
          <LogoTile key={`a-${client.id}`} client={client} />
        ))}
        {clients.map((client) => (
          <LogoTile key={`b-${client.id}`} client={client} hidden />
        ))}
      </ul>
    </div>
  );
}

export default async function ClientsSection() {
  const lang = await getServerLang();
  const t = getTranslations(lang);
  const per = Math.ceil(CLIENTS_DATA.length / ROWS.length);
  const rows = ROWS.map((r, i) => ({
    ...r,
    clients: CLIENTS_DATA.slice(i * per, (i + 1) * per),
  }));

  return (
    <ClientsModalProvider>
      <section className="relative isolate w-full overflow-hidden bg-white py-16 text-black md:py-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(0,0,0,0.12)_1px,transparent_1px)] [background-size:22px_22px] [-webkit-mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)] [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[820px] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-black/5 via-black/[0.02] to-black/5 blur-3xl"
        />

        <div className="mx-auto mb-10 px-6 text-center md:mb-14">
          <h2 className="text-3xl font-light tracking-tight text-black sm:text-4xl md:text-5xl">
            {t.egHome.clientsTitle}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5B5B5B] md:text-base">
            {t.egHome.clientsDesc}
          </p>

          <div className="mt-7 inline-flex items-center gap-4 rounded-2xl border border-black/10 bg-white/80 px-6 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.06)] backdrop-blur-xl">
            <span className="text-3xl font-light tracking-tight md:text-4xl">{CLIENTS_DATA.length}+</span>
            <span className="h-8 w-px bg-black/15" />
            <span className="text-start text-[11px] font-medium uppercase leading-tight tracking-[0.2em] text-[#5B5B5B] rtl:tracking-normal">
              {t.egHome.clientsCountLabel1}
              <br />
              {t.egHome.clientsCountLabel2}
            </span>
          </div>

          <p className="mt-3 text-[11px] font-medium tracking-[0.16em] text-neutral-400 uppercase rtl:tracking-normal">
            {t.egHome.clientsHint}
          </p>
        </div>

        <div className="flex flex-col gap-1 md:gap-2">
          {rows.map((r, i) => (
            <MarqueeRow key={i} clients={r.clients} anim={r.anim} duration={r.duration} />
          ))}
        </div>
      </section>
    </ClientsModalProvider>
  );
}
