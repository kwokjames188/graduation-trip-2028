import { useTranslations } from "next-intl";
import Image from "next/image";
import { BusFront, Clock3, Footprints, MapPin, TramFront } from "lucide-react";
import {
  airportMapUrl,
  busRouteUrl,
  cityCenterMapUrl,
  cityCenterRelatedUrl,
  atomicBombDomeRelatedUrl,
  peaceMuseumRelatedUrl,
  atomicBombDomeMapUrl,
  peaceMuseumMapUrl,
  mitchanRelatedUrl,
  mitchanMapUrl,
  okonomimuraRelatedUrl,
  okonomimuraMapUrl,
  granviaRelatedUrl,
  granviaMapUrl,
  granviaSouthGateRelatedUrl,
  granviaSouthGateMapUrl,
  rihgaRelatedUrl,
  rihgaMapUrl,
  ResourceLink,
} from "../ItineraryDayShared";

export default function ItineraryDay1() {
  const t = useTranslations("Pages");
  const dayTitle = t("itineraryDayOne.title");
  const airport = {
    title: t("itineraryDayOne.airport.title"),
    duration: t("itineraryDayOne.airport.duration"),
    description: t("itineraryDayOne.airport.description"),
    usefulInformation: t("itineraryDayOne.airport.usefulInformation"),
    bus: t("itineraryDayOne.airport.bus"),
    googleMaps: t("itineraryDayOne.airport.googleMaps"),
  };
  const cityCenter = {
    kind: "cityCenter" as const,
    title: t("itineraryDayOne.cityCenter.title"),
    duration: t("itineraryDayOne.cityCenter.duration"),
    googleMaps: t("itineraryDayOne.cityCenter.googleMaps"),
    description: t("itineraryDayOne.cityCenter.description"),
    imageAlt: t("itineraryDayOne.cityCenter.imageAlt"),
    relatedSite: t("itineraryDayOne.cityCenter.relatedSite"),
    sightseeingSpotsTitle: t(
      "itineraryDayOne.cityCenter.sightseeingSpotsTitle",
    ),
  };
  const sightseeingSpots = [
    {
      title: t(
        "itineraryDayOne.cityCenter.spots.atomicBombDome.title",
      ),
      walkFrom: t(
        "itineraryDayOne.cityCenter.spots.atomicBombDome.walkFrom",
      ),
      duration: t(
        "itineraryDayOne.cityCenter.spots.atomicBombDome.duration",
      ),
      description: t(
        "itineraryDayOne.cityCenter.spots.atomicBombDome.description",
      ),
      imageAlt: t(
        "itineraryDayOne.cityCenter.spots.atomicBombDome.imageAlt",
      ),
      image: "/itinerary/atomic-bomb-dome.jpg",
      relatedUrl: atomicBombDomeRelatedUrl,
      mapUrl: atomicBombDomeMapUrl,
    },
    {
      title: t(
        "itineraryDayOne.cityCenter.spots.peaceMuseum.title",
      ),
      walkFrom: t(
        "itineraryDayOne.cityCenter.spots.peaceMuseum.walkFrom",
      ),
      duration: t(
        "itineraryDayOne.cityCenter.spots.peaceMuseum.duration",
      ),
      description: t(
        "itineraryDayOne.cityCenter.spots.peaceMuseum.description",
      ),
      imageAlt: t(
        "itineraryDayOne.cityCenter.spots.peaceMuseum.imageAlt",
      ),
      image: "/itinerary/peace-memorial-museum.jpg",
      relatedUrl: peaceMuseumRelatedUrl,
      mapUrl: peaceMuseumMapUrl,
    },
  ];
  const travelDuration = t("itineraryDayOne.travelDuration");
  const dinner = {
    kind: "dinner" as const,
    title: t("itineraryDayOne.dinner.title"),
    restaurant: t("itineraryDayOne.dinner.restaurant"),
    imageAlt: t("itineraryDayOne.dinner.imageAlt"),
    description: t("itineraryDayOne.dinner.description"),
    relatedSite: t("itineraryDayOne.dinner.relatedSite"),
    googleMaps: t("itineraryDayOne.dinner.googleMaps"),
    walkDuration: t("itineraryDayOne.dinner.walkDuration"),
    otherOptionTitle: t("itineraryDayOne.dinner.otherOptionTitle"),
    otherOptionName: t("itineraryDayOne.dinner.otherOptionName"),
    otherOptionWalkDuration: t(
      "itineraryDayOne.dinner.otherOptionWalkDuration",
    ),
    otherOptionImageAlt: t("itineraryDayOne.dinner.otherOptionImageAlt"),
    otherOptionDescription: t("itineraryDayOne.dinner.otherOptionDescription"),
  };
  const hotel = {
    kind: "hotel" as const,
    title: t("itineraryDayOne.hotel.title"),
    name: t("itineraryDayOne.hotel.name"),
    imageAlt: t("itineraryDayOne.hotel.imageAlt"),
    description: t("itineraryDayOne.hotel.description"),
    relatedSite: t("itineraryDayOne.hotel.relatedSite"),
    googleMaps: t("itineraryDayOne.hotel.googleMaps"),
    otherOptionsTitle: t("itineraryDayOne.hotel.otherOptionsTitle"),
  };
  const otherHotels = [
    {
      name: t("itineraryDayOne.hotel.otherOptions.southGate.name"),
      image: "/itinerary/hotel-granvia-south-gate.webp",
      imageAlt: t("itineraryDayOne.hotel.otherOptions.southGate.imageAlt"),
      description: t(
        "itineraryDayOne.hotel.otherOptions.southGate.description",
      ),
      relatedUrl: granviaSouthGateRelatedUrl,
      mapUrl: granviaSouthGateMapUrl,
    },
    {
      name: t("itineraryDayOne.hotel.otherOptions.rihga.name"),
      image: "/itinerary/rihga-royal-hiroshima.jpg",
      imageAlt: t("itineraryDayOne.hotel.otherOptions.rihga.imageAlt"),
      walkFrom: t(
        "itineraryDayOne.hotel.otherOptions.rihga.walkFrom",
      ),
      description: t(
        "itineraryDayOne.hotel.otherOptions.rihga.description",
      ),
      relatedUrl: rihgaRelatedUrl,
      mapUrl: rihgaMapUrl,
    },
  ];
  const stops = [
    { kind: "airport" as const, ...airport, mapUrl: airportMapUrl },
    { ...cityCenter, mapUrl: cityCenterMapUrl },
    { ...dinner, mapUrl: mitchanMapUrl },
    { ...hotel, mapUrl: granviaMapUrl },
  ];
  const transitions = [
    { mode: "bus" as const, duration: travelDuration },
    { mode: "walk" as const, duration: dinner.walkDuration },
    {
      mode: "tram" as const,
      duration: t("itineraryDayOne.hotel.travelDuration"),
    },
  ];

  return (
    <section aria-labelledby="itinerary-day-title" className="mt-6">
      <h2
        id="itinerary-day-title"
        className="mx-auto max-w-3xl text-center text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl"
      >
        {dayTitle}
      </h2>

      <ol className="mx-auto mt-10 max-w-4xl">
        {stops.map((stop, index) => (
          <li key={stop.title}>
            <article className="relative rounded-md border border-cyan-500 bg-white px-5 pb-7 pt-8 shadow-sm sm:px-8 sm:pb-8 sm:pl-14">
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -top-7 grid size-14 place-items-center"
              >
                <MapPin className="absolute size-14 fill-orange-500 text-orange-500" />
                <span className="relative -top-1 text-xl font-bold text-white">
                  {index + 1}
                </span>
              </span>

              <h3 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                {stop.title}
              </h3>
              {"duration" in stop && (
                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                  <Clock3 className="size-4 shrink-0" aria-hidden="true" />
                  {t("itineraryTimeRequired", { duration: stop.duration })}
                </p>
              )}

              {stop.kind === "airport" && (
                <>
                  <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                    {stop.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                    <ResourceLink href="https://www.hij.airport.jp/en/">
                      {stop.usefulInformation}
                    </ResourceLink>
                    <ResourceLink href={busRouteUrl}>{stop.bus}</ResourceLink>
                    <ResourceLink href={stop.mapUrl}>
                      {stop.googleMaps}
                    </ResourceLink>
                  </div>
                </>
              )}

              {stop.kind === "cityCenter" && (
                <div className="mt-6">
                  <figure className="relative aspect-[16/9] overflow-hidden rounded-md">
                    <Image
                      src="/itinerary/hiroshima-city.jpg"
                      alt={stop.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 800px, 100vw"
                      className="object-cover"
                    />
                  </figure>

                  <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                    {stop.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                    <ResourceLink href={cityCenterRelatedUrl}>
                      {stop.relatedSite}
                    </ResourceLink>
                    <ResourceLink href={stop.mapUrl}>
                      {stop.googleMaps}
                    </ResourceLink>
                  </div>

                  <section
                    aria-labelledby="sightseeing-spots-title"
                    className="mt-8 border-t border-slate-200 pt-7"
                  >
                    <h4
                      id="sightseeing-spots-title"
                      className="text-xl font-bold text-slate-800 sm:text-2xl"
                    >
                      {stop.sightseeingSpotsTitle}
                    </h4>

                    <div className="mt-5 divide-y divide-slate-200">
                      {sightseeingSpots.map((spot) => (
                        <article key={spot.title} className="py-7 first:pt-0">
                          <h5 className="text-lg font-bold text-slate-800">
                            {spot.title}
                          </h5>

                          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-700">
                            <p className="flex items-start gap-1.5">
                              <Footprints
                                className="mt-0.5 size-4 shrink-0"
                                aria-hidden="true"
                              />
                              {spot.walkFrom}
                            </p>
                            <p className="flex items-center gap-1.5">
                              <Clock3
                                className="size-4 shrink-0"
                                aria-hidden="true"
                              />
                              {t("itineraryTimeRequired", {
                                duration: spot.duration,
                              })}
                            </p>
                          </div>

                          <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                            <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                              <Image
                                src={spot.image}
                                alt={spot.imageAlt}
                                fill
                                sizes="(min-width: 640px) 200px, 100vw"
                                className="object-cover"
                              />
                            </figure>
                            <p className="text-sm leading-7 text-slate-700 sm:text-base">
                              {spot.description}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                            <ResourceLink href={spot.relatedUrl}>
                              {stop.relatedSite}
                            </ResourceLink>
                            <ResourceLink href={spot.mapUrl}>
                              {stop.googleMaps}
                            </ResourceLink>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {stop.kind === "dinner" && (
                <>
                  <p className="mt-1 text-lg font-bold text-slate-800">
                    {stop.restaurant}
                  </p>
                  <Image
                    src="/itinerary/mitchan-orizuru-tower.jpg"
                    alt={stop.imageAlt}
                    width={1000}
                    height={380}
                    sizes="(min-width: 1024px) 800px, 100vw"
                    className="mt-5 h-auto w-full rounded-md"
                  />
                  <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                    {stop.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                    <ResourceLink href={mitchanRelatedUrl}>
                      {stop.relatedSite}
                    </ResourceLink>
                    <ResourceLink href={stop.mapUrl}>
                      {stop.googleMaps}
                    </ResourceLink>
                  </div>
                  <section
                    aria-labelledby="other-dining-option-title"
                    className="mt-8 border-t border-slate-200 pt-7"
                  >
                    <h4
                      id="other-dining-option-title"
                      className="text-xl font-bold text-slate-800 sm:text-2xl"
                    >
                      {stop.otherOptionTitle}
                    </h4>
                    <h5 className="mt-5 text-lg font-bold text-slate-800">
                      {stop.otherOptionName}
                    </h5>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                      <Footprints className="size-4 shrink-0" aria-hidden="true" />
                      {stop.otherOptionWalkDuration}
                    </p>
                    <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                      <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                        <Image
                          src="/itinerary/okonomimura.jpg"
                          alt={stop.otherOptionImageAlt}
                          fill
                          sizes="(min-width: 640px) 200px, 100vw"
                          className="object-cover"
                        />
                      </figure>
                      <div>
                        <p className="text-sm leading-7 text-slate-700 sm:text-base">
                          {stop.otherOptionDescription}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                          <ResourceLink href={okonomimuraRelatedUrl}>
                            {stop.relatedSite}
                          </ResourceLink>
                          <ResourceLink href={okonomimuraMapUrl}>
                            {stop.googleMaps}
                          </ResourceLink>
                        </div>
                      </div>
                    </div>
                  </section>
                </>
              )}

              {stop.kind === "hotel" && (
                <>
                  <p className="mt-1 text-lg font-bold text-slate-800">
                    {stop.name}
                  </p>
                  <Image
                    src="/itinerary/hotel-granvia-hiroshima.jpg"
                    alt={stop.imageAlt}
                    width={1366}
                    height={768}
                    sizes="(min-width: 1024px) 800px, 100vw"
                    className="mt-5 h-auto w-full rounded-md"
                  />
                  <p className="mt-5 text-sm leading-7 text-slate-700 sm:text-base">
                    {stop.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                    <ResourceLink href={granviaRelatedUrl}>
                      {stop.relatedSite}
                    </ResourceLink>
                    <ResourceLink href={stop.mapUrl}>
                      {stop.googleMaps}
                    </ResourceLink>
                  </div>
                  <section
                    aria-labelledby="other-accommodation-options-title"
                    className="mt-8 border-t border-slate-200 pt-7"
                  >
                    <h4
                      id="other-accommodation-options-title"
                      className="text-xl font-bold text-slate-800 sm:text-2xl"
                    >
                      {stop.otherOptionsTitle}
                    </h4>
                    <div className="mt-5 divide-y divide-slate-200">
                      {otherHotels.map((option) => (
                        <article key={option.name} className="py-7 first:pt-0">
                          <h5 className="text-lg font-bold text-slate-800">
                            {option.name}
                          </h5>
                          {"walkFrom" in option && (
                            <p className="mt-3 flex items-start gap-1.5 text-sm text-slate-700">
                              <Footprints
                                className="mt-0.5 size-4 shrink-0"
                                aria-hidden="true"
                              />
                              {option.walkFrom}
                            </p>
                          )}
                          <div className="mt-4 grid items-start gap-4 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
                            <figure className="relative aspect-[4/3] overflow-hidden rounded-md">
                              <Image
                                src={option.image}
                                alt={option.imageAlt}
                                fill
                                sizes="(min-width: 640px) 200px, 100vw"
                                className="object-cover"
                              />
                            </figure>
                            <div>
                              <p className="text-sm leading-7 text-slate-700 sm:text-base">
                                {option.description}
                              </p>
                              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-cyan-700">
                                <ResourceLink href={option.relatedUrl}>
                                  {stop.relatedSite}
                                </ResourceLink>
                                <ResourceLink href={option.mapUrl}>
                                  {stop.googleMaps}
                                </ResourceLink>
                              </div>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </article>

            {index < transitions.length && (
              <div className="relative ml-7 flex h-32 items-center border-l border-cyan-500 pl-10">
                <span className="absolute -left-6 grid size-12 place-items-center rounded-full border border-cyan-500 bg-white text-slate-700">
                  {transitions[index].mode === "bus" ? (
                    <BusFront className="size-7" aria-hidden="true" />
                  ) : transitions[index].mode === "tram" ? (
                    <TramFront className="size-6" aria-hidden="true" />
                  ) : (
                    <Footprints className="size-6" aria-hidden="true" />
                  )}
                </span>
                <span className="text-sm text-slate-700">
                  {transitions[index].duration}
                </span>
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
