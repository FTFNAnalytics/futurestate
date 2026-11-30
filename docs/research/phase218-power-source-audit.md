# Phase 218 power source audit

Inspection date: November 29, 2026, America/Cambridge_Bay. Web inspection began at 2026-11-30T03:37:50Z. Status: research input for a local prototype, not dataset admission, independent review or release acceptance.

## Bounded question

How did annual U.S. utility-scale net electricity generation and electricity sales to ultimate customers change between 2022 and 2025? Present two separately defined series. The result describes annual quantities, not whether electricity was available at a particular location and hour.

The November 24, 2026 edition of EIA's Electric Power Monthly provides both series in public HTML without an API credential. Both tables mark 2025 and earlier values final. The geography is the United States; Table 5.1 explicitly specifies the fifty states and District of Columbia. Use complete calendar years only, not the tables' 2026 year-to-date or rolling-year rows.

## Exact source inputs

The following original response bodies were downloaded without editing and preserved outside the public web directory. Reproduction should verify each checksum before extracting. These snapshots contain source-site markup and must be treated as data, not executed as project code or copied into the public site as active HTML.

| Input | Source and exact column | Retrieval UTC | Bytes | SHA256 |
| --- | --- | --- | ---: | --- |
| `phase218-inputs/eia-epm-table-1-1-2026-11-29.html` | [EIA Electric Power Monthly Table 1.1](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_1_01), Annual Totals, Total Generation at Utility Scale Facilities | 2026-11-30T03:39:12.2700828Z | 111287 | `d3d1e8e895e05fe7cb91fb07f1f1f6d45d66534e7770fa0c05a3a4427069eb5a` |
| `phase218-inputs/eia-epm-table-5-1-2026-11-29.html` | [EIA Electric Power Monthly Table 5.1](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_1), Annual Totals, All Sectors | 2026-11-30T03:39:12.6240607Z | 72276 | `2892617d99d46bb4ef90fc2e4acf08aedd1c9782a4b87b1cd2a956ef696c0876` |

Publisher: U.S. Energy Information Administration. Publication release: November 24, 2026. Observation periods: January through December in each selected year. Classification: final published statistical series, not an FTFN estimate, scenario or forecast. “Final” should not be relabeled as unrevisable or as a direct sensor observation.

The initial sandboxed download could not open a socket. The narrowly scoped, approved network call then retrieved the two public inputs successfully; no dependency, security setting or API credential changed.

## Verified values

All inputs below are **thousand megawatthours**. Each selected raw HTML row was cross-checked after download against the official web-rendered table by the same AI research workflow; this was not independent subject review.

| Calendar year | Utility-scale net generation | Sales to ultimate customers |
| --- | ---: | ---: |
| 2022 | 4,230,668 | 3,927,169 |
| 2023 | 4,183,270 | 3,874,253 |
| 2024 | 4,308,634 | 3,975,382 |
| 2025 | 4,425,029 | 4,079,909 |

In each HTML input, select the Annual Totals block before the first monthly block headed Year 2024. Table 1.1 annual rows have sixteen cells; the year is cell zero and utility-scale generation is cell twelve. Table 5.1 rows have six cells; All Sectors is cell five. Do not match the first occurrence of a year across an unbounded document: both inputs also contain year-to-date and rolling-year rows.

Table 5.1 divides sales into residential, commercial, industrial and transportation sectors. Use its published All Sectors total rather than summing rounded components. For example, the displayed 2023 sector components sum to 3,874,254 while the published total is 3,874,253.

## Transformations and interpretation

Divide thousand MWh by 1,000 to display TWh. Within each series, calculate percentage change as `(end / start - 1) * 100`. The 2022 to 2025 changes are 194.361 TWh, or approximately 4.59%, for utility-scale net generation, and 152.740 TWh, or approximately 3.89%, for sales. Preserve original integers in the downloadable dataset and round only the presentation.

The two series should not be stacked, subtracted to claim transmission losses, divided to claim an efficiency rate, or treated as a closed supply-and-demand balance. Sales exclude direct use; international trade and other accounting differences also matter. Utility-scale generation excludes the separately estimated small-scale solar PV column. These are distinct measurements, not a series of matched electricity transactions. EIA also explains that monthly generation follows calendar periods while sales billing periods can differ. [Sales table notes](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_1), [EIA generation and sales definitions](https://www.eia.gov/energyexplained/electricity/electricity-in-the-us-generation-capacity-and-sales.php).

No selected value is missing or marked withheld. Do not replace unavailable values with zero when expanding the series. Retain each source snapshot as a version: a later revised release should create a new provenance record and an explicit comparison, not silently change this one.

Annual aggregate changes cannot attribute growth to data centres, demonstrate affordability, measure power quality or establish a dependable-capacity margin. Those questions need separate time-resolved, local, cost or reliability evidence. This prototype supplies scale and trend context to the dependable-power article.

## Primary sources for the explanation

- [EIA capacity and generation FAQ](https://www.eia.gov/tools/faqs/faq.php?id=101&t=3): capacity is a power capability under specified conditions; generation is energy over a period. Net generation subtracts the plant's own electricity use. Nameplate, seasonal tested capacity and capacity factor answer different questions. The page was inspected November 29; no publication date was established.
- [EIA battery duration explanation](https://www.eia.gov/TodayinEnergy/detail.php?id=51798), published March 25, 2022: duration is energy capacity divided by power capacity. Use this for the definition, not as the latest installed-battery inventory. A 1 MW battery with 4 MWh usable energy has a four-hour arithmetic duration under the stated full-power assumption; this illustration is not a named asset's demonstrated operating performance.
- [EIA electricity delivery explanation](https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php): electricity must pass through transmission, substations and distribution, and balancing authorities coordinate supply and demand. This explains why an annual generation total does not establish local service availability.
- [Berkeley Lab Queued Up](https://emp.lbl.gov/queues/): the June 2026 report covers interconnection records through year-end 2025. Impact studies identify necessary network work and assign costs. Queue entries and even interconnection agreements are not commercial operation. Keep any queue statistic attached to its exact cohort and cutoff; no queue dataset was extracted for this prototype.

The EIA generation-capacity-sales explainer includes 2025 numerical paragraphs sourced to February 2026 preliminary data. Do not use those older numbers to override the pinned November 2026 final tables. It is useful here for definitions only.

## Reuse and next checks

[EIA's copyright and reuse policy](https://www.eia.gov/about/copyrights_reuse.php) permits reuse of its public-domain data and requests acknowledgment including the publication date. Attribute displayed and downloadable data to EIA, November 24, 2026, and identify FTFN transformations. The EIA logo and licensed photographs are not included in that blanket permission; the prototype needs neither. Any translated explanation should identify FTFN as responsible for its translation and link the original.

Next steps are deterministic extraction from the pinned HTML, checksum and schema tests, independent checks of representative arithmetic, an accessible chart/table/download comparison, and the project's applicable review and admission decision. No measured-series admission or full Phase 218 data-feature completion is established by this audit alone.
