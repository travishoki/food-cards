import { AllergiesSort } from "./AllergiesPage.hooks";
import {
	ALLERGY_SEVERITIES,
	ALLERGY_SEVERITY_LABELS,
	AllergySeverity,
} from "./allergies.const";
import { FilterSection } from "../FilterSection/FilterSection";

import "./AllergiesControls.scss";

type AllergiesControlsProps = {
	onSeverityFilter: (severity: AllergySeverity | null) => void;
	onSort: (sort: AllergiesSort) => void;
	severityFilter: AllergySeverity | null;
	sort: AllergiesSort;
};

const SORT_OPTIONS: { label: string; value: AllergiesSort }[] = [
	{ label: "Name", value: "name" },
	{ label: "Severity", value: "severity" },
];

const SEVERITY_OPTIONS: { label: string; value: AllergySeverity }[] = [
	{ label: "Mild", value: ALLERGY_SEVERITIES.mild },
	{ label: "Moderate", value: ALLERGY_SEVERITIES.moderate },
	{ label: "Severe", value: ALLERGY_SEVERITIES.severe },
];

export const AllergiesControls = ({
	onSeverityFilter,
	onSort,
	severityFilter,
	sort,
}: AllergiesControlsProps) => (
	<div className="allergies-controls">
		<FilterSection label="Sort:">
			{SORT_OPTIONS.map((opt) => (
				<button
					key={opt.value}
					aria-pressed={sort === opt.value}
					className={`allergies-controls__btn ${sort === opt.value ? "is-active" : ""}`}
					onClick={() => onSort(opt.value)}
					type="button"
				>
					{opt.label}
				</button>
			))}
		</FilterSection>
		<FilterSection label="Severity:">
			<button
				aria-pressed={severityFilter === null}
				className={`allergies-controls__btn ${severityFilter === null ? "is-active" : ""}`}
				onClick={() => onSeverityFilter(null)}
				type="button"
			>
				All
			</button>
			{SEVERITY_OPTIONS.map((opt) => (
				<button
					key={opt.value}
					aria-pressed={severityFilter === opt.value}
					className={`allergies-controls__btn ${severityFilter === opt.value ? "is-active" : ""}`}
					onClick={() => onSeverityFilter(opt.value)}
					type="button"
				>
					{ALLERGY_SEVERITY_LABELS[opt.value]}
				</button>
			))}
		</FilterSection>
	</div>
);
