import type { INodeProperties } from "n8n-workflow";

export const actionSelectorDescription: INodeProperties[] = [
	{
		displayName: "Action",
		name: "action",
		type: "options",
		noDataExpression: true,
		options: [
			{
				name: "Console Log",
				value: "console_log",
				action: "Log a message to the console",
				description: "Log a message to the console",
			},
			{
				name: "Insert Button",
				value: "insert_button",
				action: "Insert a button into the page",
				description: "Insert a button into the page",
			},
			{
				name: "Show Notification",
				value: "notification",
				action: "Show a notification",
				description: "Show a notification",
			},
			{
				name: "Extract Context",
				value: "extract_context",
				action: "Extract context from the page",
				description: "Extract context from the page",
			},
		],
		routing: {
			send: {
				type: "body",
				property: "action.type",
				value: "={{ $parameter.action }}",
			},
		},
		default: "console_log",
	},
];
