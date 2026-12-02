import { AllergiesControls } from "./AllergiesControls";
import { useAllergiesPage } from "./AllergiesPage.hooks";
import { AllergyItem } from "./AllergyItem";

import "./AllergiesPage.scss";

export const AllergiesPage = () => {
	const { filtered, setSeverityFilter, setSort, severityFilter, sort } =
		useAllergiesPage();

	return (
		<div className="allergies-page">
			<h1 className="allergies-page__title">Allergies</h1>
			<AllergiesControls
				onSeverityFilter={setSeverityFilter}
				onSort={setSort}
				severityFilter={severityFilter}
				sort={sort}
			/>
			<ul className="allergies-page__list">
				{filtered.map((allergy) => (
					<AllergyItem key={allergy.id} allergy={allergy} />
				))}
			</ul>
		</div>
	);
};
