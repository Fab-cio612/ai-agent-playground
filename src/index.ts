import express from 'express';
import agent from './agent.js';
import * as logger from "./logger.js"

const app = express();
const port = 3000;

app.get('/', async (req, res) => {
    const prompt: string = req.query["prompt"]?.toString() || "";

    logger.debug("User: " + prompt)

    const response = await agent.invoke({
        messages: [{ role: "user", content: prompt }],
    });

    if (!response || !response.messages || response.messages.length === 0) {
        logger.error("No response from agent");
        res.status(500).send({ error: "No response from agent" });
        return;
    }

    const answer = response.messages[response.messages.length - 1]?.lc_kwargs["content"] || "No answer from agent";

    logger.debug("Bot: " + answer)

    res.send(answer);
});

app.listen(port, () => {
    logger.info(`Example app listening on https://localhost:${port}`)
});
