import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import Footer from "@/components/Footer";
import ItineraryDateNav from "@/components/ItineraryDateNav";

const dayCount = 14;

export default async function ItineraryDayPage({
  params,
  searchParams,
}: {
  params: Promise<{ day: string }>;
  searchParams: Promise<{ plan?: string | string[] }>;
}) {
  const [{ day: dayParam }, { plan }] = await Promise.all([
    params,
    searchParams,
  ]);
  const day = Number(dayParam);

  if (
    !/^\d+$/.test(dayParam) ||
    !Number.isInteger(day) ||
    day < 1 ||
    day > dayCount
  ) {
    notFound();
  }

  const daySixPlan =
    day === 6 && plan === "huis-ten-bosch"
      ? "huis-ten-bosch"
      : day === 6 && plan === "unzen-onsen"
        ? "unzen-onsen"
        : undefined;

  return <ItineraryDayContent day={day} daySixPlan={daySixPlan} />;
}

function ItineraryDayContent({
  day,
  daySixPlan,
}: {
  day: number;
  daySixPlan?: "huis-ten-bosch" | "unzen-onsen";
}) {
  const t = useTranslations("Pages");

  return (
    <>
      <div className="min-h-screen bg-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h1 className="text-3xl font-bold text-slate-900">
            {t("itineraryTitle")}
          </h1>
          <ItineraryDateNav selectedDay={day - 1} daySixPlan={daySixPlan} />
        </div>
      </div>
      <Footer />
    </>
  );
}
