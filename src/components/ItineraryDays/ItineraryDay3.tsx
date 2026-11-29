import { useTranslations } from "next-intl";
import Image from "next/image";
import {
  Clock3,
  Footprints,
  MapPin,
  TrainFront,
  TramFront,
} from "lucide-react";
import { BreakfastCard, ResourceLink } from "../ItineraryDayShared";

export default function ItineraryDay3() {
  const t = useTranslations("Pages");
  return (
      <section aria-labelledby="itinerary-day-title" className="mt-6">
        <h2
          id="itinerary-day-title"
          className="mx-auto max-w-3xl text-center text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl"
        >
          {t("itineraryDayThree.title")}
        </h2>
        <BreakfastCard
          title={t("itineraryDayThree.breakfast.title")}
          hotel={t("itineraryDayThree.breakfast.hotel")}
          description={t("itineraryDayThree.breakfast.description")}
          alternative={{
            title: t("itineraryDayThree.breakfast.alternative.title"),
            name: t("itineraryDayThree.breakfast.alternative.name"),
            description: t(
              "itineraryDayThree.breakfast.alternative.description",
            ),
          }}
          hotelCheckout={t("itineraryDayThree.breakfast.hotelCheckout")}
        />
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <TrainFront className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayThree.cityCenter.trainDuration")}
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
                {t("itineraryDayThree.cityCenter.title")}
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                {t("itineraryTimeRequired", {
                  duration: t("itineraryDayThree.cityCenter.duration"),
                })}
              </p>
              <Image
                src="/itinerary/kumamoto-city-center.jpeg"
                alt={t("itineraryDayThree.cityCenter.imageAlt")}
                width={1024}
                height={682}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayThree.cityCenter.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://kumamoto.guide/en/">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Kumamoto+City+Center">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
                </ResourceLink>
              </div>
              <section
                aria-labelledby="kumamoto-sightseeing-options-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4
                  id="kumamoto-sightseeing-options-title"
                  className="text-xl font-bold text-slate-800 sm:text-2xl"
                >
                  {t("itineraryDayThree.cityCenter.sightseeingOptionsTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayThree.cityCenter.castle.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryDayThree.cityCenter.castle.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryTimeRequired", {
                        duration: t(
                          "itineraryDayThree.cityCenter.castle.duration",
                        ),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/kumamoto-castle.webp"
                        alt={t(
                          "itineraryDayThree.cityCenter.castle.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayThree.cityCenter.castle.description",
                        )}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://kumamoto.guide/en/">
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Kumamoto+Castle">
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
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <Footprints className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayThree.lunch.walkDuration")}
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
                {t("itineraryDayThree.lunch.title")}
              </h3>
              <h4 className="mt-2 text-lg font-bold text-slate-800">
                {t("itineraryDayThree.lunch.name")}
              </h4>
              <Image
                src="/itinerary/sakuranobaba-josaien.jpg"
                alt={t("itineraryDayThree.lunch.imageAlt")}
                width={1024}
                height={683}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayThree.lunch.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://kumamoto-guide.jp/spots/detail/60">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Sakuranobaba+Josaien+Kumamoto">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
                </ResourceLink>
              </div>
              <section
                aria-labelledby="josaien-options-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4
                  id="josaien-options-title"
                  className="text-xl font-bold text-slate-800 sm:text-2xl"
                >
                  {t("itineraryDayThree.lunch.optionsTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayThree.lunch.options.name")}
                  </h5>
                  <p className="mt-3 flex items-start gap-1.5 text-sm text-slate-700">
                    {t("itineraryDayThree.lunch.options.location")}
                  </p>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/suganoya-sakuranokoji.jpg"
                        alt={t("itineraryDayThree.lunch.options.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayThree.lunch.options.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://kumamoto-guide.jp/spots/detail/60">
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Suganoya+Kumamoto+Josaien+Sakura-no-Koji">
                          {t("itineraryDayThree.cityCenter.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
              </section>
              <section
                aria-labelledby="josaien-other-options-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4
                  id="josaien-other-options-title"
                  className="text-xl font-bold text-slate-800 sm:text-2xl"
                >
                  {t("itineraryDayThree.lunch.otherOptionsTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayThree.lunch.otherOptions.name")}
                  </h5>
                  <p className="mt-3 flex items-start gap-1.5 text-sm text-slate-700">
                    <Footprints
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    {t("itineraryDayThree.lunch.otherOptions.walkFrom")}
                  </p>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/oniku-no-taisho.jpg"
                        alt={t(
                          "itineraryDayThree.lunch.otherOptions.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayThree.lunch.otherOptions.description",
                        )}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://kumamoto.guide/en/">
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Basashi+to+Motsuyaki+Oniku+no+Taisho+Kumamoto">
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
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <TramFront className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayThree.garden.tramDuration")}
            </span>
          </div>
        </div>
        <ol className="mx-auto max-w-4xl">
          <li>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span aria-hidden="true" className="absolute -left-1.5 -top-7 grid size-14 place-items-center">
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">3</span>
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {t("itineraryDayThree.garden.title")}
              </h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                {t("itineraryTimeRequired", { duration: t("itineraryDayThree.garden.duration") })}
              </p>
              <Image
                src="/itinerary/suizenji-jojuen.jpg"
                alt={t("itineraryDayThree.garden.imageAlt")}
                width={1024}
                height={683}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayThree.garden.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://kumamoto-guide.jp/spots/detail/43">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Suizenji+Jojuen+Garden+Kumamoto">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
                </ResourceLink>
              </div>
              <section
                aria-labelledby="kumamoto-indoor-alternative-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4
                  id="kumamoto-indoor-alternative-title"
                  className="text-xl font-bold text-slate-800 sm:text-2xl"
                >
                  {t("itineraryDayThree.garden.indoorAlternativeTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayThree.garden.kumamon.title")}
                  </h5>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                    <p className="flex items-start gap-1.5">
                      <Footprints
                        className="mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryDayThree.garden.kumamon.walkFrom")}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Clock3
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {t("itineraryTimeRequired", {
                        duration: t(
                          "itineraryDayThree.garden.kumamon.duration",
                        ),
                      })}
                    </p>
                  </div>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/kumamon-square.webp"
                        alt={t(
                          "itineraryDayThree.garden.kumamon.imageAlt",
                        )}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t(
                          "itineraryDayThree.garden.kumamon.description",
                        )}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://kumamon-square.jp/">
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Kumamon+Square+Kumamoto">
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
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <TramFront className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayThree.dinner.tramDuration")}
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
                {t("itineraryDayThree.dinner.title")}
              </h3>
              <h4 className="mt-2 text-lg font-bold text-slate-800">
                {t("itineraryDayThree.dinner.name")}
              </h4>
              <Image
                src="/itinerary/kokutei-shimotori.jpg"
                alt={t("itineraryDayThree.dinner.imageAlt")}
                width={1024}
                height={683}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayThree.dinner.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://www.kokutei.com/">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Kumamoto+Ramen+Kokutei+Shimotori">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
                </ResourceLink>
              </div>
            </article>
          </li>
        </ol>
        <div className="mx-auto max-w-4xl">
          <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
            <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
              <TramFront className="size-6" aria-hidden="true" />
            </span>
            <span className="text-sm text-slate-700">
              {t("itineraryDayThree.accommodation.tramDuration")}
            </span>
          </div>
        </div>
        <ol className="mx-auto max-w-4xl">
          <li>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span aria-hidden="true" className="absolute -left-1.5 -top-7 grid size-14 place-items-center">
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">5</span>
              </span>
              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {t("itineraryDayThree.accommodation.title")}
              </h3>
              <h4 className="mt-2 text-lg font-bold text-slate-800">
                {t("itineraryDayThree.accommodation.name")}
              </h4>
              <Image
                src="/itinerary/the-blossom-kumamoto.jpg"
                alt={t("itineraryDayThree.accommodation.imageAlt")}
                width={1024}
                height={683}
                sizes="(min-width: 1024px) 800px, 100vw"
                className="mt-5 h-auto w-full rounded-md"
              />
              <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                {t("itineraryDayThree.accommodation.description")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                <ResourceLink href="https://the-blossom.jp/kumamoto/en/">
                  {t("itineraryDayTwo.miyajima.relatedSite")}
                </ResourceLink>
                <ResourceLink href="https://www.google.com/maps/search/?api=1&query=THE+BLOSSOM+KUMAMOTO">
                  {t("itineraryDayThree.cityCenter.googleMaps")}
                </ResourceLink>
              </div>
              <section
                aria-labelledby="kumamoto-accommodation-options-title"
                className="mt-8 border-t border-slate-200 pt-7"
              >
                <h4 id="kumamoto-accommodation-options-title" className="text-xl font-bold text-slate-800 sm:text-2xl">
                  {t("itineraryDayThree.accommodation.otherOptionsTitle")}
                </h4>
                <article className="mt-5">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayThree.accommodation.ana.name")}
                  </h5>
                  <p className="mt-3 flex items-start gap-1.5 text-sm text-slate-700">
                    <Footprints
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    {t("itineraryDayThree.accommodation.ana.walkFrom")}
                  </p>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/ana-crowne-plaza-kumamoto.avif"
                        alt={t("itineraryDayThree.accommodation.ana.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayThree.accommodation.ana.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://www.ihg.com/crowneplaza/hotels/us/en/kumamoto/kmjns/hoteldetail">
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=ANA+Crowne+Plaza+Hotel+Kumamoto+New+Sky">
                          {t("itineraryDayThree.cityCenter.googleMaps")}
                        </ResourceLink>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="mt-8 border-t border-slate-200 pt-7">
                  <h5 className="text-lg font-bold text-slate-800">
                    {t("itineraryDayThree.accommodation.nikko.name")}
                  </h5>
                  <p className="mt-3 flex items-start gap-1.5 text-sm text-slate-700">
                    <Footprints
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    {t("itineraryDayThree.accommodation.nikko.walkFrom")}
                  </p>
                  <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                    <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                      <Image
                        src="/itinerary/hotel-nikko-kumamoto.jpg"
                        alt={t("itineraryDayThree.accommodation.nikko.imageAlt")}
                        fill
                        sizes="(min-width: 640px) 200px, 100vw"
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-sm leading-7 text-slate-700 sm:text-base">
                        {t("itineraryDayThree.accommodation.nikko.description")}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                        <ResourceLink href="https://www.hotel-nikko-kumamoto.jp/en/">
                          {t("itineraryDayTwo.miyajima.relatedSite")}
                        </ResourceLink>
                        <ResourceLink href="https://www.google.com/maps/search/?api=1&query=Hotel+Nikko+Kumamoto">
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
      </section>
    );
}
