import express from "express";
import { DatabaseSync } from "node:sqlite";
import axios from "axios";
import { hmacGenerated, apiCalls } from "./tools/api.js";

const app = express();
const PORT = process.env.PORT || 3333;

app.get("/health", (_req, res) => {
	res.json({ status: "ok" });
});

//Create a weekhoob for a Fire alarm device or whatever with the following functions:
// - if the call is authorized, and the ID is confirmed and have a VXT endpoint, then
// - gets a VXT Token, calls the VXT API -Emergency Alert - Trigger the alert following the saved informations.

// const db = new DatabaseSync("data/app.db");

app.get("/alert/list/:workspace", async (_req, res) => {
	const workspaceId = _req.params.workspace;

	const alerts = await apiCalls.emergencyAlerts(
		workspaceId,
		"/v1/emergency/alerts",
	);
	// console.log(JSON.stringify(emergencies.data));
	// console.log(db.prepare("SELECT * FROM notes").all());

	res.json(alerts.data);
});

app.get("/alert/activate/:workspace/:alertid", async (_req, res) => {
	const workspaceId = _req.params.workspace;

	const options = {};

	const alerts = await apiCalls.activateEmergencyAlerts(
		_req.params.alertid,
		workspaceId,
		"/v1/emergency/alerts/activation",
		"post",
		options,
	);
	// console.log(JSON.stringify(emergencies.data));
	// console.log(db.prepare("SELECT * FROM notes").all());

	res.json(alerts.data);
});

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});
