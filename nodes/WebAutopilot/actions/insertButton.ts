import type { INodeProperties } from "n8n-workflow";

const showOnlyForInsertButton = {
	action: ["insert_button"],
};

export const insertButtonDescription: INodeProperties[] = [
	{
		displayName: "Button ID",
		name: "buttonId",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
			},
		},
		required: true,
		default: "",
		routing: {
			send: {
				type: "body",
				property: "action.data.button_id",
				value: "={{ $parameter.buttonId }}",
			},
		},
		description: "The ID of the button",
	},
	{
		displayName: "Label",
		name: "label",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
			},
		},
		default: "",
		required: true,
		placeholder: "Click me!",
		routing: {
			send: {
				type: "body",
				property: "action.data.label",
				value: "={{ $parameter.label }}",
			},
		},
		description: "The label of the button",
	},
	{
		displayName: "Icon URL",
		name: "icon_url",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
			},
		},
		default: "",
		description: "The URL of the icon to use for the button",
		routing: {
			send: {
				type: "body",
				property: "action.data.icon_url",
				value: "={{ $parameter.icon_url }}",
			},
		},
	},
	{
		displayName: "Position",
		name: "position",
		type: "options",
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
			},
		},
		required: true,
		options: [
			{ name: "Bottom - Left", value: "bottom_left" },
			{ name: "Bottom - Right", value: "bottom_right" },
			{ name: "In Page", value: "in_page" },
			{ name: "Top - Left", value: "top_left" },
			{ name: "Top - Right", value: "top_right" },
		],
		default: "top_left",
		routing: {
			send: {
				type: "body",
				property: "action.data.position",
				value: "={{ $parameter.position }}",
			},
		},
		description:
			'The position of the button. If "IN_PAGE", you need to provide either "Anchor CSS Selector" or "Anchor XPath Specifier".',
	},
	{
		displayName: "Color",
		name: "color",
		type: "options",
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
			},
		},
		required: true,
		options: [
			{ name: "Danger", value: "danger" },
			{ name: "Dark", value: "dark" },
			{ name: "Info", value: "info" },
			{ name: "Light", value: "light" },
			{ name: "Primary", value: "primary" },
			{ name: "Secondary", value: "secondary" },
			{ name: "Success", value: "success" },
			{ name: "Warning", value: "warning" },
		],
		default: "primary",
		routing: {
			send: {
				type: "body",
				property: "action.data.color",
				value: "={{ $parameter.color }}",
			},
		},
		description: "The color of the button",
	},
	{
		displayName: "Custom CSS",
		name: "custom_css",
		type: "string",
		typeOptions: {
			editor: "cssEditor",
		},
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
			},
		},
		default: "",
		routing: {
			send: {
				type: "body",
				property: "action.data.custom_css",
				value: "={{ $parameter.custom_css }}",
			},
		},
		description:
			"The custom CSS to apply to the button. See documentation for more details about classes and selectors.",
	},
	{
		displayName: "Anchor CSS Selector",
		name: "anchor_selector",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
				position: ["in_page"],
			},
		},
		default: "",
		routing: {
			send: {
				type: "body",
				property: "action.data.anchor_selector",
				value: "={{ $parameter.anchor_selector }}",
			},
		},
		description:
			"CSS selector to the anchor element in which the button will be inserted",
	},
	{
		displayName: "Anchor XPath Specifier",
		name: "anchor_xpath_specifier",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
				position: ["in_page"],
			},
		},
		default: "",
		routing: {
			send: {
				type: "body",
				property: "action.data.anchor_xpath_specifier",
				value: "={{ $parameter.anchor_xpath_specifier }}",
			},
		},
		description:
			"XPath specifier to the anchor element in which the button will be inserted",
	},
	{
		displayName: "Position to Anchor CSS Selector",
		name: "position_to_anchor",
		type: "options",
		displayOptions: {
			show: {
				...showOnlyForInsertButton,
				position: ["in_page"],
			},
		},
		options: [
			{ name: "Before", value: "before" },
			{ name: "After", value: "after" },
			{ name: "First Child", value: "first_child" },
			{ name: "Last Child", value: "last_child" },
		],
		default: "before",
		routing: {
			send: {
				type: "body",
				property: "action.data.position_to_anchor",
				value: "={{ $parameter.position_to_anchor }}",
			},
		},
		description: "The position to the anchor CSS selector",
	},
];
