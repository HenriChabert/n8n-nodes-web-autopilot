import type {
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	JsonObject,
} from "n8n-workflow";

export async function validateAndCompileContextExtractor(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const contextExtractors = this.getNodeParameter(
		"contextExtractors.contextExtractors",
	) as JsonObject;

	const { body } = requestOptions;

	body.data.context_extractors = contextExtractors;

	return requestOptions;
}
