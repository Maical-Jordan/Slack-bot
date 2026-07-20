
// Slack Bolt app with Socket Mode
require('dotenv').config();
const { App } = require('@slack/bolt');
const axios = require("axios");

const app = new App({
	token: process.env.SLACK_BOT_TOKEN,
	appToken: process.env.SLACK_APP_TOKEN,
	socketMode: true,
});

app.event('app_mention', async ({ event, say }) => {
	await say(`Hello <@${event.user}>!`);
});

app.message(/hello/i, async ({ message, say }) => {
	await say(`Hi <@${message.user}>!`);
});

app.command("/meowski-ping", async ({ command, ack, respond }) => {
	const start = Date.now();
	await ack();
	const latency = Date.now() - start;
	await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/meowski-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/meowski-ping - Check bot latency
/meowski-catfact - Get a cat fact`
  });
});

app.command("/meowski-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

(async () => {
	await app.start();
	console.log('⚡️ Bolt app is running');
})();

