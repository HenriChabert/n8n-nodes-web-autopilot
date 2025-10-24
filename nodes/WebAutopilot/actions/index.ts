import type { INodeProperties } from "n8n-workflow";
import { consoleLogDescription } from "./consoleLog";

export const actionsDescription: INodeProperties[] = [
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
	{
		displayName: "Callback URL",
		name: "callbackUrl",
		type: "string",
		default: "",
		routing: {
			request: {
				method: "POST",
				url: "={{ $parameter.callbackUrl }}",
			},
		},
		description: "The URL to call when the action is completed",
	},
	...consoleLogDescription,
];
