import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  Clock3,
  Footprints,
  MapPin,
  Ship,
  TrainFront,
} from "lucide-react";
import {
  BreakfastCard,
  ResourceLink,
  miyajimaRelatedUrl,
  miyajimaMapUrl,
  kakiyaRelatedUrl,
  kakiyaMapUrl,
} from "../ItineraryDayShared";

export default function ItineraryDay2() {
  const t = useTranslations("Pages");
    return (
      <section aria-labelledby="itinerary-day-title" className="mt-6">
        <h2
          id="itinerary-day-title"
          className="mx-auto max-w-3xl text-center text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl"
        >
          {t("itineraryDayTwo.title")}
        </h2>
        <BreakfastCard
          title={t("itineraryDayTwo.breakfast.title")}
          hotel={t("itineraryDayTwo.breakfast.hotel")}
          description={t("itineraryDayTwo.breakfast.description")}
        />
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <TrainFront className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayTwo.trainDuration")}
            </span>
          </div>
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-0 size-[10px] -translate-y-1/2 rounded-full border-2 border-cyan-500 bg-white"
            />
            <span className="absolute left-10 top-0 -translate-y-1/2 text-sm font-medium whitespace-nowrap text-slate-700">
              {t("itineraryDayTwo.stationName")}
            </span>
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <Ship className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayTwo.ferryDuration")}
            </span>
          </div>
        </div>
        <ol className="mx-auto max-w-4xl">
          <li>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -top-7 grid size-14 place-items-center"
              >
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">
                  1
                </span>
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {t("itineraryDayTwo.miyajima.title")}
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                {t("itineraryTimeRequired", {
                  duration: t("itineraryDayTwo.miyajima.duration"),
                })}
              </p>
              <Image
                src="/itinerary/miyajima.webp"
                alt={t("itineraryDayTwo.miyajima.imageAlt")}
                width={1151}
                height={768}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayTwo.miyajima.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href={miyajimaRelatedUrl}>
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href={miyajimaMapUrl}>
                  {t("itineraryDayTwo.miyajima.googleMaps")}
                </ResourceLink>
              </div>
              <section
                aria-labelledby="miyajima-sightseeing-options-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4
                  id="miyajima-sightseeing-options-title"
                  className="text-xl font-bold text-slate-800 sm:text-2xl"
                >
                  {t("itineraryDayTwo.miyajima.sightseeingOptionsTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t(
                      "itineraryDayTwo.miyajima.omotesando.title",
                    )}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t(
                        "itineraryDayTwo.miyajima.omotesando.walkFrom",
                      )}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryTimeRequired", {
                        duration: t(
                          "itineraryDayTwo.miyajima.omotesando.duration",
                        ),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/miyajima-omotesando.jpg"
                        alt={t(
                          "itineraryDayTwo.miyajima.omotesando.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayTwo.miyajima.omotesando.description",
                        )}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Miyajima+Omotesando+Shopping+Street">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.miyajima.itsukiCoffee.title")}
                  </h5>
                  <p className="mt-3 flex items-center gap-1.5 text-sm text-slate-700">
                    <Clock3
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                    {t("itineraryTimeRequired", {
                      duration: t(
                        "itineraryDayTwo.miyajima.itsukiCoffee.duration",
                      ),
                    })}
                  </p>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/itsuki-coffee-miyajima.webp"
                        alt={t(
                          "itineraryDayTwo.miyajima.itsukiCoffee.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayTwo.miyajima.itsukiCoffee.description",
                        )}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=%E4%BC%8A%E9%83%BD%E5%B2%90%E7%8F%88%E7%90%B2+Miyajima">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.miyajima.toyokuni.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryDayTwo.miyajima.toyokuni.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryTimeRequired", {
                        duration: t(
                          "itineraryDayTwo.miyajima.toyokuni.duration",
                        ),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/toyokuni-shrine.jpg"
                        alt={t("itineraryDayTwo.miyajima.toyokuni.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayTwo.miyajima.toyokuni.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Toyokuni+Shrine+Senjokaku+Miyajima">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.miyajima.itsukushima.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryDayTwo.miyajima.itsukushima.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryTimeRequired", {
                        duration: t(
                          "itineraryDayTwo.miyajima.itsukushima.duration",
                        ),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/itsukushima-shrine.jpg"
                        alt={t(
                          "itineraryDayTwo.miyajima.itsukushima.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayTwo.miyajima.itsukushima.description",
                        )}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Itsukushima+Shrine+Miyajima">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
              </section>
            </article>
          </li>
        </ol>
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <Footprints className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayTwo.kakiya.walkDuration")}
            </span>
          </div>
        </div>
        <ol className="mx-auto max-w-4xl">
          <li>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -top-7 grid size-14 place-items-center"
              >
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">
                  2
                </span>
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {t("itineraryDayTwo.kakiya.title")}
              </h3>
              <h4 className="mt-2 text-lg font-bold text-slate-800">
                {t("itineraryDayTwo.kakiya.name")}
              </h4>
              <Image
                src="/itinerary/kakiya.webp"
                alt={t("itineraryDayTwo.kakiya.imageAlt")}
                width={1152}
                height={768}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayTwo.kakiya.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href={kakiyaRelatedUrl}>
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href={kakiyaMapUrl}>
                  {t("itineraryDayTwo.miyajima.googleMaps")}
                </ResourceLink>
              </div>
            </article>
          </li>
        </ol>
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <Footprints className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayTwo.misen.walkDuration")}
            </span>
          </div>
        </div>
        <ol className="mx-auto max-w-4xl">
          <li>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -top-7 grid size-14 place-items-center"
              >
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">
                  3
                </span>
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {t("itineraryDayTwo.misen.title")}
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                {t("itineraryTimeRequired", {
                  duration: t("itineraryDayTwo.misen.duration"),
                })}
              </p>
              <Image
                src="/itinerary/mt-misen.webp"
                alt={t("itineraryDayTwo.misen.imageAlt")}
                width={1397}
                height={915}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                <strong>{t("itineraryDayTwo.misen.descriptionLead")}</strong>
                {t("itineraryDayTwo.misen.description")}
              </p>
              <section
                aria-labelledby="misen-sightseeing-options-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4
                  id="misen-sightseeing-options-title"
                  className="text-xl font-bold text-slate-800 sm:text-2xl"
                >
                  {t("itineraryDayTwo.misen.sightseeingOptionsTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.misen.momijidani.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryDayTwo.misen.momijidani.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryTimeRequired", {
                        duration: t(
                          "itineraryDayTwo.misen.momijidani.duration",
                        ),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/momijidani-park.jpg"
                        alt={t("itineraryDayTwo.misen.momijidani.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayTwo.misen.momijidani.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Momijidani+Park+Miyajima">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.misen.ropeway.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryDayTwo.misen.ropeway.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryTimeRequired", {
                        duration: t("itineraryDayTwo.misen.ropeway.duration"),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/miyajima-ropeway.jpg"
                        alt={t("itineraryDayTwo.misen.ropeway.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayTwo.misen.ropeway.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Miyajima+Ropeway">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.misen.shishiiwa.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryDayTwo.misen.shishiiwa.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryTimeRequired", {
                        duration: t("itineraryDayTwo.misen.shishiiwa.duration"),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/shishiiwa-observatory.jpg"
                        alt={t("itineraryDayTwo.misen.shishiiwa.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayTwo.misen.shishiiwa.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Shishiiwa+Observatory+Miyajima">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.misen.hondo.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryDayTwo.misen.hondo.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryTimeRequired", {
                        duration: t("itineraryDayTwo.misen.hondo.duration"),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/misen-hondo.jpg"
                        alt={t("itineraryDayTwo.misen.hondo.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayTwo.misen.hondo.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Misen+Hondo+Miyajima">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.misen.summit.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryDayTwo.misen.summit.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryTimeRequired", {
                        duration: t("itineraryDayTwo.misen.summit.duration"),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/misen-summit.jpg"
                        alt={t("itineraryDayTwo.misen.summit.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayTwo.misen.summit.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Mount+Misen+Observatory+Miyajima">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
              </section>
              <section
                aria-labelledby="misen-indoor-alternative-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4
                  id="misen-indoor-alternative-title"
                  className="text-xl font-bold text-slate-800 sm:text-2xl"
                >
                  {t("itineraryDayTwo.misen.indoorAlternativeTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayTwo.misen.aquarium.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryDayTwo.misen.aquarium.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                      {t("itineraryTimeRequired", {
                        duration: t("itineraryDayTwo.misen.aquarium.duration"),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/miyaji-marine.jpg"
                        alt={t("itineraryDayTwo.misen.aquarium.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayTwo.misen.aquarium.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href={miyajimaRelatedUrl}>
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Miyajima+Public+Aquarium+Miyaji+Marine">
                          {t("itineraryDayTwo.miyajima.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
              </section>
            </article>
          </li>
        </ol>
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <Footprints className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayTwo.shopping.walkDuration")}
            </span>
          </div>
        </div>
        <ol className="mx-auto max-w-4xl">
          <li>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -top-7 grid size-14 place-items-center"
              >
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">
                  4
                </span>
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {t("itineraryDayTwo.shopping.title")}
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                {t("itineraryTimeRequired", {
                  duration: t("itineraryDayTwo.shopping.duration"),
                })}
              </p>
              <Image
                src="/itinerary/miyajima-last-shopping.jpg"
                alt={t("itineraryDayTwo.shopping.imageAlt")}
                width={1024}
                height={768}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayTwo.shopping.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href={miyajimaRelatedUrl}>
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Miyajima+Omotesando+Shopping+Street">
                  {t("itineraryDayTwo.miyajima.googleMaps")}
                </ResourceLink>
              </div>
            </article>
          </li>
        </ol>
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span
              aria-hidden="true"
              className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700"
            >
              <Ship className="size-6" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayTwo.dinner.ferryDuration")}
            </span>
          </div>
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-0 size-[10px] -translate-y-1/2 rounded-full border-2 border-cyan-500 bg-white"
            />
            <span className="absolute left-10 top-0 -translate-y-1/2 text-sm font-medium whitespace-nowrap text-slate-700">
              {t("itineraryDayTwo.dinner.changeStation")}
            </span>
            <span
              aria-hidden="true"
              className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700"
            >
              <TrainFront className="size-6" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayTwo.dinner.trainDuration")}
            </span>
          </div>
        </div>
        <ol className="mx-auto max-w-4xl">
          <li>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -top-7 grid size-14 place-items-center"
              >
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">
                  5
                </span>
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {t("itineraryDayTwo.dinner.title")}
              </h3>
              <h4 className="mt-2 text-lg font-bold text-slate-800">
                {t("itineraryDayTwo.dinner.name")}
              </h4>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                <Footprints className="size-4 shrink-0" aria-hidden="true" />
                {t("itineraryDayTwo.dinner.walkFrom")}
              </p>
              <Image
                src="/itinerary/onomichi-ramen-sanko-dish.jpg"
                alt={t("itineraryDayTwo.dinner.imageAlt")}
                width={1024}
                height={768}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayTwo.dinner.descriptionLead") && (
                  <strong>{t("itineraryDayTwo.dinner.descriptionLead")}</strong>
                )}
                {t("itineraryDayTwo.dinner.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://hkq7.otoshiana.com/chugoku/index.html">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Onomichi+Ramen+Sanko+Hiroshima">
                  {t("itineraryDayTwo.dinner.googleMaps")}
                </ResourceLink>
              </div>
            </article>
          </li>
        </ol>
      </section>
    );
}
