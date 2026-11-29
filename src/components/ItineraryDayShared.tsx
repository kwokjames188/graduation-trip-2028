import Image from "next/image";
import { ExternalLink } from "lucide-react";

export const airportMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Hiroshima+Airport";
export const cityCenterMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Hiroshima+city+center";
export const busRouteUrl =
  "https://www.google.com/maps/dir/?api=1&origin=Hiroshima+Airport&destination=Hiroshima+city+center&travelmode=transit";
export const cityCenterRelatedUrl = "https://dive-hiroshima.com/en/";
export const atomicBombDomeRelatedUrl = "https://whc.unesco.org/en/list/775/";
export const peaceMuseumRelatedUrl = "https://hpmmuseum.jp/?lang=eng";
export const atomicBombDomeMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Atomic+Bomb+Dome+Hiroshima";
export const peaceMuseumMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Hiroshima+Peace+Memorial+Museum";
export const mitchanRelatedUrl = "https://www.okonomi.co.jp/";
export const mitchanMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Okonomiyaki+Mitchan+Sohonten+Orizuru+Tower+Branch";
export const okonomimuraRelatedUrl = "https://www.okonomimura.jp/";
export const okonomimuraMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Okonomimura+Hiroshima";
export const granviaRelatedUrl = "https://jrwest-hotels.jp/en/granvia-hiroshima/";
export const granviaMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Hotel+Granvia+Hiroshima";
export const granviaSouthGateRelatedUrl = "https://www.hgh.co.jp/southgate/";
export const granviaSouthGateMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Hotel+Granvia+Hiroshima+South+Gate";
export const rihgaRelatedUrl = "https://www.rihga.com/hiroshima";
export const rihgaMapUrl =
  "https://www.google.com/maps/search/?api=1&query=RIHGA+Royal+Hotel+Hiroshima";
export const miyajimaRelatedUrl = "https://www.miyajima.or.jp/english/";
export const miyajimaMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Miyajima+Itsukushima";
export const kakiyaRelatedUrl = "https://www.kaki-ya.jp/";
export const kakiyaMapUrl =
  "https://www.google.com/maps/search/?api=1&query=Kakiya+Miyajima+Oyster+Restaurant";

export function ResourceLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 underline underline-offset-2 hover:text-cyan-900"
    >
      {children}
      <ExternalLink className="size-3.5" aria-hidden="true" />
    </a>
  );
}

export function BreakfastCard({
  title,
  hotel,
  description,
  alternative,
  hotelCheckout,
}: {
  title: string;
  hotel: string;
  description: string;
  hotelCheckout?: string;
  alternative?: {
    title: string;
    name: string;
    description: string;
  };
}) {
  return (
    <article className="mx-auto mt-10 max-w-4xl rounded-md border border-cyan-500 bg-white px-5 py-7 shadow-sm sm:px-8 sm:py-8 sm:pl-14">
      <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
        {title}
      </h3>
      <h4 className="mt-2 text-lg font-bold text-slate-800">{hotel}</h4>
      <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
        {description}
      </p>
      {alternative && (
        <section className="mt-7 border-t border-slate-200 pt-6">
          <h4 className="text-xl font-bold text-slate-800 sm:text-2xl">
            {alternative.title}
          </h4>
          <h5 className="mt-3 text-lg font-bold text-slate-800">
            {alternative.name}
          </h5>
          <Image
            src="/itinerary/ekiben-shinkansen.jpg"
            alt={alternative.name}
            width={1024}
            height={683}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="mt-4 h-auto w-full rounded-md"
          />
          <p className="mt-4 text-sm leading-7 text-slate-700 sm:text-base">
            {alternative.description}
          </p>
        </section>
      )}
      {hotelCheckout && (
        <p className="mt-7 border-t border-slate-200 pt-6 text-sm leading-7 text-slate-700 sm:text-base">
          {hotelCheckout}
        </p>
      )}
    </article>
  );
}
