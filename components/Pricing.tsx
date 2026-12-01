import { Info } from "lucide-react";
import type { Locale } from "@/lib/locale";
import { dictionary } from "@/lib/translations";
import { SectionHeading } from "./SectionHeading";

const priceRows = [
  { adult: "16,95 €", child: "8,95 €", periods: [{ meal: "lunch", days: "weekdayLunch" }] },
  { adult: "19,95 €", child: "11,95 €", periods: [{ meal: "dinner", days: "weekdayDinner" }] },
  {
    adult: "20,95 €",
    child: "11,95 €",
    periods: [
      { meal: "lunch", days: "weekendLunch" },
      { meal: "dinner", days: "weekendDinner" },
    ],
  },
] as const;

export function Pricing({ locale }: { locale: Locale }) {
  const { pricing: t } = dictionary[locale];

  return (
    <section id="precos" className="pricing-section section-pad" tabIndex={-1} aria-labelledby="pricing-title">
      <div className="shell pricing-inner @container">
        <SectionHeading id="pricing-title" title={t.title} />
        <div className="pricing-frame">
          <table className="pricing-table" aria-labelledby="pricing-title" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">{t.period}</th>
                <th scope="col" role="columnheader">{t.adult}</th>
                <th scope="col" role="columnheader">{t.child} <span className="price-detail">{t.childAge}</span></th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {priceRows.map(({ adult, child, periods }) => (
                <tr key={periods[0].days} role="row">
                  <th scope="row" role="rowheader">
                    {periods.map(({ meal, days }) => (
                      <span className="pricing-period" key={meal}>
                        {t.meals[meal]} <span className="price-detail">{t.days[days]}</span>
                      </span>
                    ))}
                  </th>
                  <td role="cell"><data value={adult}>{adult}</data></td>
                  <td role="cell"><data value={child}>{child}</data></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="pricing-notes"><Info aria-hidden="true" size={18} strokeWidth={1.6} /><span>{t.notes.join(" ")}</span></p>
      </div>
    </section>
  );
}
