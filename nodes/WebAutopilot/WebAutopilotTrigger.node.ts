import {
	NodeConnectionTypes,
	type IDataObject,
	type IHookFunctions,
	type INodeType,
	type INodeTypeDescription,
	type IWebhookFunctions,
	type IWebhookResponseData,
} from "n8n-workflow";

import { consoleLogDescription } from "./actions/consoleLog";
import { extractContextDescription } from "./actions/extractContext";
import { insertButtonDescription } from "./actions/insertButton";
import { showNotificationDescription } from "./actions/showNotification";
import { listUsers } from "./listSearch/listUsers";
import { actionSelectorDescription } from "./nodeProperties/actionSelector";
import { webAutopilotApiRequest } from "./shared/transport";
export class WebAutopilotTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: "Web Autopilot Trigger",
		name: "webAutopilotTrigger",
		icon: {
			light: "file:../../icons/web-autopilot-icon-dark.svg",
			dark: "file:../../icons/web-autopilot-icon.svg",
		},
		group: ["trigger"],
		version: 1,
		subtitle: "={{ $parameter.event }}",
		description: "Trigger a Web Autopilot workflow",
		defaults: {
			name: "Web Autopilot Trigger",
		},
		usableAsTool: true,
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		webhooks: [
			{
				name: "default",
				httpMethod: "POST",
				responseMode: "onReceived",
				path: "webhook",
				responseData:
					"={{ JSON.stringify({ action: $parameter.additionalFields.directAction.action }) }}",
			},
		],
		credentials: [
			{
				name: "webAutopilotApi",
				required: true,
				displayOptions: {
					show: {},
				},
			},
		],
		properties: [
			{
				displayName: "Event",
				default: "manual_trigger_in_popup",
				name: "event",
				options: [
					{
						name: "On Page Opened",
						value: "page_opened",
						description: "Triggers when a new page is loaded",
					},
					{
						name: "On Button Clicked",
						value: "button_clicked",
						description:
							"Triggers when you click a button that has been previously injected",
					},
					{
						name: "Manual",
						value: "manual_trigger_in_popup",
						description:
							"Triggers when you click on the trigger in web extension popup",
					},
				],
				required: true,
				type: "options",
			},
			{
				displayName: "Button ID",
				name: "buttonId",
				type: "string",
				displayOptions: {
					show: {
						event: ["button_clicked"],
					},
				},
				default: "",
				description: "The ID of the button to use",
			},
			{
				displayName: "Additional Fields",
				name: "additionalFields",
				placeholder: "Add Field",
				description: "Additional fields to add",
				type: "collection",
				default: {},
				options: [
					{
						displayName: "URL Regex",
						name: "urlRegex",
						type: "string",
						default: ".*",
						description: "The regex to filter the URL",
					},
					{
						displayName: "User",
						name: "userId",
						type: "resourceLocator",
						default: { mode: "list", value: "" },
						modes: [
							{
								displayName: "By Email",
								name: "list",
								type: "list",
								placeholder: "Select a user...",
								typeOptions: {
									searchListMethod: "listUsers",
								},
							},
						],
						description: "Trigger will only be available for the selected user",
					},
					{
						displayName: "Direct Action",
						name: "directAction",
						type: "fixedCollection",
						default: {},
						placeholder: "Add Direct Action",
						options: [
							{
								displayName: "Action",
								name: "action",
								values: [
									...actionSelectorDescription,
									...consoleLogDescription,
									...insertButtonDescription,
									...showNotificationDescription,
									...extractContextDescription,
								],
							},
						],
					},
				],
			},
		],
	};

	methods = {
		listSearch: {
			listUsers,
		},
	};

	webhookMethods = {
		default: {
			async checkExists(this: IHookFunctions): Promise<boolean> {
				const webhookData = this.getWorkflowStaticData("node");
				const triggerId = webhookData?.webhookId as string | undefined;

				if (!triggerId) {
					return false;
				}

				const response = await webAutopilotApiRequest.call(
					this,
					"GET",
					`/triggers/${triggerId}`,
				);
				return response.status === 200;
			},
			async create(this: IHookFunctions): Promise<boolean> {
				const webhookData = this.getWorkflowStaticData("node");
				const workflow = this.getWorkflow();

				const workflowName =
					workflow.name || `Untitled Workflow (${workflow.id})`;
				const webhookUrl = this.getNodeWebhookUrl("default") as string;
				const mode = this.getMode();

				const event = this.getNodeParameter("event") as string;
				const additionalFields = this.getNodeParameter(
					"additionalFields",
				) as IDataObject;

				const urlRegex = additionalFields.urlRegex as string;
				const userId = additionalFields.userId ?? null;

				let triggerName = workflowName;

				if (mode === "manual") {
					triggerName = `${workflowName} (Test)`;
				}

				const buttonId = this.getNodeParameter("buttonId", null);

				const response = await webAutopilotApiRequest.call(
					this,
					"POST",
					"/triggers/new-with-webhook",
					{},
					{
						name: triggerName,
						source: "n8n",
						event,
						url_regex: urlRegex,
						user_id: userId,
						webhook_url: webhookUrl,
						button_id: buttonId,
					},
				);

				const triggerId = response.id;
				webhookData.webhookId = triggerId;

				return response.status === 200;
			},
			async delete(this: IHookFunctions): Promise<boolean> {
				const webhookData = this.getWorkflowStaticData("node");
				const triggerId = webhookData?.webhookId as string | undefined;

				if (!triggerId) {
					return false;
				}

				delete webhookData.webhookId;

				try {
					const response = await webAutopilotApiRequest.call(
						this,
						"DELETE",
						`/triggers/${triggerId}`,
					);
					return response.status === 200;
				} catch {
					return false;
				}
			},
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const bodyData = this.getBodyData();

		return {
			workflowData: [this.helpers.returnJsonArray(bodyData)],
		};
	}
}
