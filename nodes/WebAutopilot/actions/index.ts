import type { INodeProperties } from "n8n-workflow";
import { actionSelectorDescription } from "../nodeProperties/actionSelector";
import { consoleLogDescription } from "./consoleLog";
import { insertButtonDescription } from "./insertButton";
import { showNotificationDescription } from "./showNotification";
import { extractContextDescription } from "./extractContext";

export const actionsDescription: INodeProperties[] = [
	...actionSelectorDescription,
	{
		displayName: "Webhook Usage ID",
		name: "webhookUsageId",
		type: "string",
		default: "",
		routing: {
			request: {
				method: "POST",
				url: "={{$credentials.serverUrl}}/api/v1/webhook-usages/{{ $parameter.webhookUsageId }}/callback",
			},
		},
		description: "The ID of the webhook usage to callback",
	},
	...consoleLogDescription,
	...insertButtonDescription,
	...showNotificationDescription,
	...extractContextDescription,
];
