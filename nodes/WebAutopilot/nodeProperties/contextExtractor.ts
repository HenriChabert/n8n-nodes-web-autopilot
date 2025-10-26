import type { INodeProperties, INodePropertyCollection } from "n8n-workflow";

const contextExtractorCollectionDescription: INodePropertyCollection[] = [
	{
		name: "contextExtractor",
		displayName: "Context Extractors",
		values: [
			{
				displayName: "Name",
				name: "name",
				type: "string",
				required: true,
				default: "",
				description: "The name of the context extractor",
			},
			{
				displayName: "CSS Selector",
				name: "css_selector",
				type: "string",
				default: "body",
				required: true,
				placeholder: "body",
				description: "The CSS selector to extract the context from",
			},
			{
				displayName: "XPath Specifier",
				name: "xpath_specifier",
				type: "string",
				default: "",
				description: "The XPath specifier to extract the context from",
			},
			{
				displayName: "Extract Type",
				name: "extract_type",
				type: "options",
				required: true,
				options: [
					{ name: "Text", value: "text" },
					{ name: "HTML", value: "html" },
					{ name: "Attribute", value: "attribute" },
					{ name: "Value", value: "value" },
				],
				default: "text",
				description: "The type of the context to extract",
			},
			{
				displayName: "Attribute Name",
				name: "attribute_name",
				type: "string",
				displayOptions: {
					show: {
						extract_type: ["attribute"],
					},
				},
				default: "",
				placeholder: "class",
				description: "The name of the attribute to extract",
			},
		],
	},
];

export const contextExtractorProperty: INodeProperties = {
	displayName: "Context Extractors",
	name: "contextExtractors",
	type: "fixedCollection",
	placeholder: "Add Context Extractor",
	typeOptions: {
		multipleValues: true,
	},
	required: true,
	default: [],
	options: [...contextExtractorCollectionDescription],
	routing: {
		send: {
			type: "body",
			property: "action.data.context_extractors",
			value: "={{ $parameter.contextExtractors.contextExtractor }}",
		},
	},
	description: "Context extractors to use",
};
