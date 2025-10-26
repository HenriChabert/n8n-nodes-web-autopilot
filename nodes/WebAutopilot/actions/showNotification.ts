import type { INodeProperties } from "n8n-workflow";

const showOnlyForShowNotification = {
	action: ["notification"],
};

export const showNotificationDescription: INodeProperties[] = [
	{
		displayName: "Message",
		name: "message",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForShowNotification,
			},
		},
		default: "",
		required: true,
		routing: {
			send: {
				type: "body",
				property: "action.data.message",
				value: "={{ $parameter.message }}",
			},
		},
		description: "The message of the notification",
	},
	{
		displayName: "Title",
		name: "title",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForShowNotification,
			},
		},
		default: "",
		routing: {
			send: {
				type: "body",
				property: "action.data.title",
				value: "={{ $parameter.title }}",
			},
		},
		description: "The title of the notification",
	},
	{
		displayName: "Icon URL",
		name: "icon_url",
		type: "string",
		displayOptions: {
			show: {
				...showOnlyForShowNotification,
			},
		},
		default: "",
		description: "The URL of the icon to use for the notification",
		routing: {
			send: {
				type: "body",
				property: "action.data.icon_url",
				value: "={{ $parameter.icon_url }}",
			},
		},
	},
];
