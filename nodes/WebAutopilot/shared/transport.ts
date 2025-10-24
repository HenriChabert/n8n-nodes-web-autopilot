import type {
	IHookFunctions,
	IExecuteFunctions,
	IExecuteSingleFunctions,
	ILoadOptionsFunctions,
	IHttpRequestMethods,
	IDataObject,
	IHttpRequestOptions,
	JsonObject,
} from "n8n-workflow";
import { NodeApiError } from "n8n-workflow";

export async function webAutopilotApiRequest(
	this:
		| IHookFunctions
		| IExecuteFunctions
		| IExecuteSingleFunctions
		| ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	resource: string,
	qs: IDataObject = {},
	body: IDataObject | undefined = undefined,
) {
	const credentials = await this.getCredentials("webAutopilotApi");

	if (!credentials) {
		throw new Error("No Web Autopilot credentials found");
	}

	const options: IHttpRequestOptions = {
		method: method,
		qs,
		body,
		url: `${credentials.serverUrl}/api/v1${resource}`,
		json: true,
	};

	try {
		const response = await this.helpers.httpRequestWithAuthentication.call(
			this,
			"webAutopilotApi",
			options,
		);

		return response;
	} catch (error) {
		throw new NodeApiError(this.getNode(), error as JsonObject);
	}
}
