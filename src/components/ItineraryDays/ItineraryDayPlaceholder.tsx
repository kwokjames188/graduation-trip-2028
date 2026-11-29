import { useTranslations } from "next-intl";

export default function ItineraryDayPlaceholder({ day }: { day: number }) {
  const t = useTranslations("Pages");

  return (
    <section
      aria-labelledby="itinerary-day-placeholder-title"
      className="mx-auto mt-6 max-w-4xl rounded-md border border-dashed border-cyan-500 bg-white px-5 py-12 text-center shadow-sm"
    >
      <h2
        id="itinerary-day-placeholder-title"
        className="text-2xl font-bold text-slate-800"
      >
        {t("itineraryDayPlaceholderTitle", { day })}
      </h2>
      <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
        {t("itineraryDayPlaceholderDescription")}
      </p>
    </section>
  );
}
