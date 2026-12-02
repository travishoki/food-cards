import { useState } from "react";

import { ALLERGIES, AllergySeverity } from "./allergies.const";

export type AllergiesSort = "name" | "severity";

export const useAllergiesPage = () => {
	const [severityFilter, setSeverityFilter] =
		useState<AllergySeverity | null>(null);
	const [sort, setSort] = useState<AllergiesSort>("name");

	const filtered = ALLERGIES.filter(
		(a) => severityFilter === null || a.severity === severityFilter,
	).sort((a, b) => {
		if (sort === "severity") {
			const diff = a.severity - b.severity;

			return diff !== 0 ? diff : a.name.localeCompare(b.name);
		}

		return a.name.localeCompare(b.name);
	});

	return { filtered, setSeverityFilter, setSort, severityFilter, sort };
};
