import "dotenv/config"
import { SocialFetchClient } from "@socialfetch/sdk"
import { HumanMessage, SystemMessage } from "@langchain/core/messages"

import { ChatOpenAI } from "@langchain/openai"

import { MCPAdapter } from "@langchain/mcp-adapters"
import { StateGraph, MessagesAnnotation, START } from "@langchain/langgraph"
import { ToolNode, toolsCondition } from "@langchain/langgraph/prebuilt"
import { tool } from "@langchain/core/tools"
import { z } from "zod"


const apiKey = process.env.SOCIALFETCH_API_KEY!

if (!apiKey) {
    throw new Error("Api key is missing!")
}

const sf = new SocialFetchClient({ apiKey });

const instagramProfile = tool(
    async ({ handle }) => {
        const res = await sf.instagram.getProfileV2({ profile: handle });
        if (!res.ok) {
            return `Error ${res.error.code} : ${res.error.message}`
        }
        return JSON.stringify(res.value.data)
    },
    {
        name: "instagram_profile",
        description: "Get live public instagram profile for a handle",
        schema: z.object({ handle: z.string().describe("Email without @") })
    }
)

const mcp = new MCPAdapter({
    servers: {
        socialfetch: {
            transport: "http",
            url: "https://api.socialfetch.dev/mcp?tools=reddit_search_list",
            headers: { "x-api-key": apiKey }
        }
    }
});

const wanted = ["instagram_profile", "reddit_search_list"];
const mcpTools = (await mcp.listTools()).filter((t) => wanted.some((name) => t.name.endsWith(name)));

const tools = [instagramProfile, ...mcpTools];

tools.forEach((t) => console.log(t.name));

const model = new ChatOpenAI({
    model: "gpt-4.1-mini",
}).bindTools(tools);

const agent = async (state: typeof MessagesAnnotation.State) => {
    const reply = await model.invoke([
        new SystemMessage(`You are a creator research analyst. Always fetch live data with tools. Never invent numbers. If a tool fails, say no.`),
        ...state.messages
    ])
    return {messages:[reply]}
}

const graph = new StateGraph(MessagesAnnotation)
.addNode("agent", agent)
.addNode("tools", new ToolNode(tools))
.addEdge(START, "agent")
.addConditionalEdges("agent", toolsCondition)
.addEdge("tools", "agent")
.compile()

const question = process.argv[2] ?? "We are a dev tools startup. Should we sponsor @patelonremote Check Instagram and what Reddit says."

try {
    const stream = await graph.stream(
        
        {messages:[new HumanMessage(question)]},
        {streamMode:"updates", recursionLimit:15}
    );

    for await (const {agent} of stream){
        if(!agent) continue;
        const [reply] = agent.messages;

        if(reply.tool_calls?.length){
            reply.tool_calls.forEach((c) => console.log(`Calling ${c.name}, ${c.args}`))
        } else{
            console.log(`\n${reply.text}`)
        }
    }
} finally {
    await mcp.close();
}