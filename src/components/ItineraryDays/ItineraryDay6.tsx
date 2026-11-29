"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import ItineraryDayFivePlanSelector from "../ItineraryDayFivePlanSelector";

export default function ItineraryDay6({
  initialPlan,
}: {
  initialPlan?: "huis-ten-bosch" | "unzen-onsen";
}) {
  const t = useTranslations("Pages");
  const [selectedPlan, setSelectedPlan] = useState<
    "huis-ten-bosch" | "unzen-onsen"
  >(initialPlan ?? "huis-ten-bosch");

  return (
    <section aria-labelledby="itinerary-day-title" className="mt-6">
      <ItineraryDayFivePlanSelector
        label={t("itineraryDaySixPlans")}
        selectedPlan={selectedPlan}
        onPlanChange={setSelectedPlan}
        huisTenBoschLabel={t("itineraryHuisTenBoschPlan")}
        unzenOnsenLabel={t("itineraryUnzenOnsenPlan")}
        huisTenBoschTitle={t("itineraryDaySixHuisTenBoschTitle")}
        unzenOnsenTitle={t("itineraryDaySixUnzenOnsenTitle")}
      />
      <article className="mx-auto mt-10 max-w-4xl rounded-md border border-cyan-500 bg-white px-5 py-7 shadow-sm sm:px-8 sm:py-8 sm:pl-14">
        <p className="text-sm leading-7 text-slate-700 sm:text-base">
          {selectedPlan === "huis-ten-bosch"
            ? t("itineraryDaySixHuisTenBoschDescription")
            : t("itineraryDaySixUnzenOnsenDescription")}
        </p>
      </article>
    </section>
  );
}
