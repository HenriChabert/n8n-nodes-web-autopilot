import type { INodeProperties } from "n8n-workflow";
import { contextExtractorProperty } from "../nodeProperties/contextExtractor";

const showOnlyForExtractContext = {
	action: ["extract_context"],
};

export const extractContextDescription: INodeProperties[] = [
	{
		...contextExtractorProperty,
		displayOptions: {
			show: {
				...showOnlyForExtractContext,
			},
		},
	},
];
