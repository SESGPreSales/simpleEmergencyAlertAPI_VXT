import axios from "axios";
import crypto from "node:crypto";

let apiKey = process.env.APIKEY;
let orgId = process.env.ORGANIZATIONID;
let secretKey = process.env.SECRET;
let baseUrl = process.env.APIURL;

export const hmacGenerated = () => {
	let time = Math.floor(Date.now() / 1000);
	let authStr = orgId + time + apiKey;

	return crypto.createHmac("sha512", secretKey).update(authStr).digest("hex");
};

export const apiCalls = {
	async emergencyAlerts(workspaceId, URI, method = "get") {
		const authToken = "Bearer " + hmacGenerated(); // Bearer token uses the HMAC generated above
		const url = baseUrl + URI; // VXT OpenAPI URL
		let time = Math.floor(Date.now() / 1000);

		const options = {
			url: url,
			headers: {
				tokenTime: parseInt(time), // Same time used to create the HMAC
				Auth: authToken,
				workspaceId: workspaceId, // Registered Workspace ID
				AppId: apiKey, // Send your API Key in the AppId header.
			},
			method: method, // REST call method
		};

		const response = await axios(options);
		return response;
	},
	async activateEmergencyAlerts(
		alertId,
		workspaceId,
		URI,
		method = "post",
		info,
	) {
		let time = Math.floor(Date.now() / 1000);

		const authToken = "Bearer " + hmacGenerated(); // Bearer token uses the HMAC generated above
		const url = baseUrl + URI; // VXT OpenAPI URL
		const body = {
			alert: {
				alertId: alertId,
			},
			screens: {
				target: "tagged",
				taglist: ["317409"],
				operator: "or",
			},
			durationType: "fixed",
			durationTime: "00:01:00",
			activationType: "manual",
		};

		const options = {
			url: url,
			headers: {
				tokenTime: parseInt(time), // Same time used to create the HMAC
				Auth: authToken,
				workspaceId: workspaceId, // Registered Workspace ID
				AppId: apiKey, // Send your API Key in the AppId header.
			},
			data: body,
			method: method, // REST call method
		};

		const response = await axios(options);
		return response;
	},
};
