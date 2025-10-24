import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class WebAutopilot implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'N8N Web Extension',
		name: 'webAutopilot',
		icon: { light: 'file:../../icons/web-autopilot-icon-dark.svg', dark: 'file:../../icons/web-autopilot-icon.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with users browser through n8n web extension',
		defaults: {
			name: 'N8N Web Extension',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'webAutopilotApi',
				required: true,
				displayOptions: {
					show: {
						authentication: ['apiKey'],
					},
				},
			},
		],
		requestDefaults: {
			baseURL: '{{$credentials.serverUrl}}',
			headers: {
				'X-WAP-Key': '{{$credentials.apiKey}}',
			},
		},
		properties: [

		],
	};

	methods = {};
}
