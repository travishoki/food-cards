import { Allergy, ALLERGY_SEVERITY_LABELS } from "./allergies.const";

import "./AllergyItem.scss";

type AllergyItemProps = {
	allergy: Allergy;
};

export const AllergyItem = ({ allergy }: AllergyItemProps) => (
	<li className={`allergy-item allergy-item--severity-${allergy.severity}`}>
		<span className="allergy-item__name">{allergy.name}</span>
		<span className="allergy-item__severity">
			{ALLERGY_SEVERITY_LABELS[allergy.severity]}
		</span>
	</li>
);
