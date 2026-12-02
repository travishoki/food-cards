export const ALLERGY_SEVERITIES = {
	mild: 1,
	moderate: 2,
	severe: 3,
} as const;

export type AllergySeverity =
	(typeof ALLERGY_SEVERITIES)[keyof typeof ALLERGY_SEVERITIES];

export const ALLERGY_SEVERITY_LABELS: Record<AllergySeverity, string> = {
	1: "Mild",
	2: "Moderate",
	3: "Severe",
};

export type Allergy = {
	id: string;
	name: string;
	severity: AllergySeverity;
};

export const ALLERGIES: Allergy[] = [
	{ id: "peanuts", name: "Peanuts", severity: 3 },
	{ id: "tree-nuts", name: "Tree Nuts", severity: 3 },
	{ id: "shellfish", name: "Shellfish", severity: 3 },
	{ id: "fish", name: "Fish", severity: 2 },
	{ id: "milk", name: "Milk", severity: 2 },
	{ id: "eggs", name: "Eggs", severity: 2 },
	{ id: "wheat", name: "Wheat", severity: 2 },
	{ id: "soy", name: "Soy", severity: 1 },
	{ id: "sesame", name: "Sesame", severity: 1 },
	{ id: "mustard", name: "Mustard", severity: 1 },
	{ id: "celery", name: "Celery", severity: 1 },
	{ id: "lupin", name: "Lupin", severity: 1 },
	{ id: "molluscs", name: "Molluscs", severity: 2 },
	{ id: "sulphites", name: "Sulphites", severity: 1 },
];
