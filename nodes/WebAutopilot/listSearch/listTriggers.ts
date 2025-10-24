import type {
	ILoadOptionsFunctions,
	INodeListSearchItems,
	INodeListSearchResult,
} from "n8n-workflow";
import { webAutopilotApiRequest } from "../shared/transport";

type TriggerSummary = {
	id: string;
	name: string;
};

type ListTriggersResponse = TriggerSummary[];

export async function listTriggers(
	this: ILoadOptionsFunctions,
): Promise<INodeListSearchResult> {
	let responseData: ListTriggersResponse = [];

	try {
		responseData = await webAutopilotApiRequest.call(this, "GET", "/triggers", {
			event: "button_clicked",
		});
	} catch {
		// will fail if the user does not have any users
	}

	const results: INodeListSearchItems[] = responseData.map(
		(item: TriggerSummary) => ({
			name: item.name,
			value: item.id,
		}),
	);

	return { results };
}
