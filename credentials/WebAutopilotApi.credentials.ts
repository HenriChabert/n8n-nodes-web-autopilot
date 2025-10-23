import type {
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	IAuthenticateGeneric
} from 'n8n-workflow';

export class WebAutopilotApi implements ICredentialType {
	name = 'webAutopilotApi';

	displayName = 'Web Autopilot API';

	icon: Icon = { light: 'file:../icons/web-autopilot-icon.svg', dark: 'file:../icons/web-autopilot-icon-dark.svg' };

	documentationUrl =
		'https://docs.web-autopilot.com/';

	properties: INodeProperties[] = [
		{
			displayName: 'Server URL',
			name: 'serverUrl',
			type: 'string',
			default: 'http://127.0.0.1:8000',
		},
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		}
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-WAP-Key': '={{$credentials?.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: `={{$credentials.serverUrl}}`,
			url: '/api/v1/system/health-admin',
			method: 'GET',
		},
	};
}
