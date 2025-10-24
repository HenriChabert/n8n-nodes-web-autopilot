import type {
	ILoadOptionsFunctions,
	INodeListSearchItems,
	INodeListSearchResult,
} from "n8n-workflow";
import { webAutopilotApiRequest } from "../shared/transport";

type UserSummary = {
	id: string;
	email: string;
	role: "admin" | "user";
};

type ListUsersResponse = UserSummary[];

export async function listUsers(
	this: ILoadOptionsFunctions,
): Promise<INodeListSearchResult> {
	let responseData: ListUsersResponse = [];

	try {
		responseData = await webAutopilotApiRequest.call(this, "GET", "/users");
	} catch {
		// will fail if the user does not have any users
	}

	const results: INodeListSearchItems[] = responseData.map(
		(item: UserSummary) => ({
			name: item.email,
			value: item.id,
		}),
	);

	return { results };
}
