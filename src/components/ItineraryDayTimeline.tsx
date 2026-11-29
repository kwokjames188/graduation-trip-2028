import type { ComponentType } from "react";
import ItineraryDay1 from "./ItineraryDays/ItineraryDay1";
import ItineraryDay10 from "./ItineraryDays/ItineraryDay10";
import ItineraryDay11 from "./ItineraryDays/ItineraryDay11";
import ItineraryDay12 from "./ItineraryDays/ItineraryDay12";
import ItineraryDay13 from "./ItineraryDays/ItineraryDay13";
import ItineraryDay14 from "./ItineraryDays/ItineraryDay14";
import ItineraryDay2 from "./ItineraryDays/ItineraryDay2";
import ItineraryDay3 from "./ItineraryDays/ItineraryDay3";
import ItineraryDay4 from "./ItineraryDays/ItineraryDay4";
import ItineraryDay5 from "./ItineraryDays/ItineraryDay5";
import ItineraryDay6 from "./ItineraryDays/ItineraryDay6";
import ItineraryDay7 from "./ItineraryDays/ItineraryDay7";
import ItineraryDay8 from "./ItineraryDays/ItineraryDay8";
import ItineraryDay9 from "./ItineraryDays/ItineraryDay9";

type ItineraryDayTimelineProps = {
  day: number;
  daySixPlan?: "huis-ten-bosch" | "unzen-onsen";
};

export default function ItineraryDayTimeline({
  day,
  daySixPlan,
}: ItineraryDayTimelineProps) {
  const components: ComponentType[] = [
    ItineraryDay1,
    ItineraryDay2,
    ItineraryDay3,
    ItineraryDay4,
    ItineraryDay5,
    ItineraryDay6,
    ItineraryDay7,
    ItineraryDay8,
    ItineraryDay9,
    ItineraryDay10,
    ItineraryDay11,
    ItineraryDay12,
    ItineraryDay13,
    ItineraryDay14,
  ];

  if (day < 0 || day >= components.length) {
    return null;
  }

  if (day === 5) {
    return <ItineraryDay6 initialPlan={daySixPlan} />;
  }

  const DayComponent = components[day];
  return <DayComponent />;
}
