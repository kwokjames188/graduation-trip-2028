 "use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import ItineraryDayFivePlanSelector from "../ItineraryDayFivePlanSelector";
import { Link } from "@/i18n/routing";
import Image from "next/image";
import {
  ArrowRight,
  BusFront,
  Clock3,
  Footprints,
  MapPin,
  Ship,
  TrainFront,
} from "lucide-react";
import { BreakfastCard, ResourceLink } from "../ItineraryDayShared";

export default function ItineraryDay5() {
  const t = useTranslations("Pages");
  const [selectedPlan, setSelectedPlan] = useState<
    "huis-ten-bosch" | "unzen-onsen"
  >("huis-ten-bosch");

  return (
    <section aria-labelledby="itinerary-day-title" className="mt-6">
      <ItineraryDayFivePlanSelector
        label={t("itineraryDayFivePlans")}
        selectedPlan={selectedPlan}
        onPlanChange={setSelectedPlan}
        huisTenBoschLabel={t("itineraryHuisTenBoschPlan")}
        unzenOnsenLabel={t("itineraryUnzenOnsenPlan")}
        huisTenBoschTitle={t("itineraryDayFiveHuisTenBoschTitle")}
        unzenOnsenTitle={t("itineraryDayFiveUnzenOnsenTitle")}
      />
      <BreakfastCard
        title={t("itineraryDayFive.breakfast.title")}
        hotel={t("itineraryDayFive.breakfast.hotel")}
        description={t("itineraryDayFive.breakfast.description")}
        hotelCheckout={t("itineraryDayThree.breakfast.hotelCheckout")}
      />
      {selectedPlan === "huis-ten-bosch" ? (
        <>
          <div className="mx-auto max-w-4xl">
            <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
              <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
                <TrainFront className="size-6" aria-hidden="true" />
              </span>
              <span className="text-sm text-slate-700">
                {t("itineraryDayFive.breakfast.trainDuration")}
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
                {t("itineraryDayFive.Huistenbosch.title")}
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                {t("itineraryTimeRequired", {
                  duration: t("itineraryDayFive.Huistenbosch.duration"),
                })}
              </p>
              <Image
                src="/itinerary/Huistenbosch.jpeg"
                alt={t("itineraryDayFive.Huistenbosch.imageAlt")}
                width={1024}
                height={682}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayFive.Huistenbosch.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://www.huistenbosch.co.jp/">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Huis+Ten+Bosch">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
                </ResourceLink>
              </div>
              <section
                aria-labelledby="Huistenbosch-sightseeing-options-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4
                  id="Huistenbosch-sightseeing-options-title"
                  className="text-xl font-bold text-slate-800 sm:text-2xl"
                >
                  {t("itineraryDayFive.Huistenbosch.sightseeingOptionsTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayFive.Huistenbosch.Domtoren.title")}
                  </h5>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/Domtoren.webp"
                        alt={t(
                          "itineraryDayFive.Huistenbosch.Domtoren.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayFive.Huistenbosch.Domtoren.description",
                        )}
                      </p>
                    </div>
                  </div>
                </article>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayFive.Huistenbosch.Palace.title")}
                  </h5>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/PalaceHTB.jpg"
                        alt={t(
                          "itineraryDayFive.Huistenbosch.Palace.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayFive.Huistenbosch.Palace.description",
                        )}
                      </p>
                    </div>
                  </div>
                </article>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayFive.Huistenbosch.Eva.title")}
                  </h5>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/Eva.jpg"
                        alt={t(
                          "itineraryDayFive.Huistenbosch.Eva.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayFive.Huistenbosch.Eva.description",
                        )}
                      </p>
                    </div>
                  </div>
                </article>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayFive.Huistenbosch.Carousel.title")}
                  </h5>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/Carousel.jpg"
                        alt={t(
                          "itineraryDayFive.Huistenbosch.Carousel.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayFive.Huistenbosch.Carousel.description",
                        )}
                      </p>
                    </div>
                  </div>
                </article>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayFive.Huistenbosch.Hayate.title")}
                  </h5>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/Hayate.jpg"
                        alt={t(
                          "itineraryDayFive.Huistenbosch.Hayate.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayFive.Huistenbosch.Hayate.description",
                        )}
                      </p>
                    </div>
                  </div>
                </article>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayFive.Huistenbosch.PANORAMA.title")}
                  </h5>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/Panorama.png"
                        alt={t(
                          "itineraryDayFive.Huistenbosch.PANORAMA.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayFive.Huistenbosch.PANORAMA.description",
                        )}
                      </p>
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
              {t("itineraryDayFive.Huistenbosch.walkDuration")}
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
                {t("itineraryDayFive.Dining.title")}
              </h3>
              <h4 className="mt-2 text-lg font-bold text-slate-800">
                {t("itineraryDayFive.Dining.name")}
              </h4>
              <Image
                src="/itinerary/Dining.jpg"
                alt={t("itineraryDayFive.Dining.imageAlt")}
                width={1024}
                height={683}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayFive.Dining.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://chinese01.huistenbosch.co.jp/gourmet/">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Huis+Ten+Bosch">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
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
              {t("itineraryDayFive.Huistenbosch.walkDuration")}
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
                {t("itineraryDayFive.light.title")}
              </h3>
              <h4 className="mt-2 text-lg font-bold text-slate-800">
                {t("itineraryDayFive.light.name")}
              </h4>
              <Image
                src="/itinerary/light.webp"
                alt={t("itineraryDayFive.light.imageAlt")}
                width={1024}
                height={683}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayFive.light.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://www.huistenbosch.co.jp/event/fireworks/nightshow/?_gl=1*r7umpf*_gcl_au*NjQ3OTMzOTM0LjE3OTU5NDE1NDQuLS4tLjE3OTU5NDE3OTMuMTQwMzkxMzQ3Ny4xNzk1OTQxNzk0LjE3OTU5NDQ4MTU.*_ga*MTMzMjg5NDA1OC4xNzk1OTQxNTQ0*_ga_PRVZC7ED2L*czE3OTU5NDE1NDQkbzEkZzEkdDE3OTU5NDQ4MTckajE5JGwwJGgw&_syec=12796400.636757ad-d318-4811-8d87-d469c3f2b1e8">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Huis+Ten+Bosch">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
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
              {t("itineraryDayFive.Huistenbosch.walkDuration")}
            </span>
          </div>
        </div>
        <ol className="mx-auto max-w-4xl">
          <li>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span aria-hidden="true" className="absolute -left-1.5 -top-7 grid size-14 place-items-center">
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">4</span>
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {t("itineraryDayFive.accommodation.title")}
              </h3>
              <h4 className="mt-2 text-lg font-bold text-slate-800">
                {t("itineraryDayFive.accommodation.name")}
              </h4>
              <Image
                src="/itinerary/OkuraHTB.webp"
                alt={t("itineraryDayFive.accommodation.imageAlt")}
                width={1024}
                height={683}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayFive.accommodation.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://okura.com/ja/japan/nagasaki/hotel-okura-jr-huis-ten-bosch">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Hotel+Okura+JR+Huis+Ten+Bosch">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
                </ResourceLink>
              </div>
              <section
                aria-labelledby="kumamoto-accommodation-options-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4 id="kumamoto-accommodation-options-title" className="text-xl font-bold text-slate-800 sm:text-2xl">
                  {t("itineraryDayFive.accommodation.otherOptionsTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayFive.accommodation.Nikko.name")}
                  </h5>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/NikkoHTB.jpg"
                        alt={t("itineraryDayFive.accommodation.Nikko.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayFive.accommodation.Nikko.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://www.nikko-htb.co.jp">
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Hotel+Nikko+Huis+Ten+Bosch">
                          {t("itineraryDayThree.cityCenter.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayFive.accommodation.Haag.name")}
                  </h5>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/Haag.jpg"
                        alt={t("itineraryDayFive.accommodation.Haag.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayFive.accommodation.Haag.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://www.huistenbosch.co.jp/hotels/hd/">
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Hotel+Den+Haag+Huis+Ten+Bosch">
                          {t("itineraryDayThree.cityCenter.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
              </section>
            </article>
          </li>
        </ol>
        </>
      ) : (
        <>
          <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <BusFront className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayFive.busDuration1")}
            </span>
          </div>
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-0 size-[10px] -translate-y-1/2 rounded-full border-2 border-cyan-500 bg-white"
            />
            <span className="absolute left-10 top-0 -translate-y-1/2 text-sm font-medium whitespace-nowrap text-slate-700">
              {t("itineraryDayFive.stationName")}
            </span>
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <Ship className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayFive.ferryDuration")}
            </span>
          </div>
        </div>
        </>
      )}
      <div className="mt-8 flex justify-center">
        <Link
          href={
            selectedPlan === "huis-ten-bosch"
              ? "/itinerary/6?plan=huis-ten-bosch"
              : "/itinerary/6?plan=unzen-onsen"
          }
          className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-sky-700"
        >
          {t("itineraryNextDaySix")}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
