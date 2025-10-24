import {
	NodeConnectionTypes,
	type INodeType,
	type INodeTypeDescription,
} from "n8n-workflow";
import { actionsDescription } from "./actions";

export class WebAutopilot implements INodeType {
	description: INodeTypeDescription = {
		displayName: "Web Autopilot",
		name: "webAutopilot",
		icon: {
			light: "file:../../icons/web-autopilot-icon-dark.svg",
			dark: "file:../../icons/web-autopilot-icon.svg",
		},
		group: ["input"],
		version: 1,
		subtitle: '={{$parameter["action"] + ": " + $parameter["message"]}}',
		description: "Interact with users browser through n8n web extension",
		defaults: {
			name: "Web Autopilot",
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: "webAutopilotApi",
				required: true,
			},
		],
		requestDefaults: {
			baseURL: "={{$credentials.serverUrl}}",
			headers: {
				"X-WAP-Key": "={{$credentials.apiKey}}",
			},
		},
		properties: [...actionsDescription],
	};

	methods = {};
}
