import type { INodeProperties } from "n8n-workflow";

const showOnlyForConsoleLog = {
	action: ["console_log"],
};

export const consoleLogDescription: INodeProperties[] = [
	{
		displayName: "Message",
		name: "message",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForConsoleLog,
			},
		},
		default: "",
		routing: {
			send: {
				type: "body",
				property: "action.data.message",
				value: "={{ $parameter.message }}",
			},
		},
		description: "Log a message to the console",
	},
];
