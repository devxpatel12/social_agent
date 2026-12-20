# Social Media AI Agent with LangGraph, TypeScript & MCP

Build an AI-powered social media research agent using **LangGraph, TypeScript, LangChain, OpenAI, and Social Fetch's Hosted MCP Server**.

This project demonstrates how to build an AI agent that understands natural-language questions, selects the appropriate tools, fetches social media data, and generates intelligent responses.

## Try Social Fetch

**Access 88+ social platforms through one API key and a hosted MCP server.**

https://www.socialfetch.dev/?utm_source=youtube&utm_medium=creator&utm_campaign=patel_mern_mcp_dec2026

Social Fetch provides access to 88+ social platforms, including Instagram, TikTok, Reddit, YouTube, X, LinkedIn, Meta Ad Library, TikTok Ad Library, Google Ad Library, and more.

- 88+ social platforms
- 1,117 documented operations
- Hosted OAuth 2.1 MCP server
- Single API key integration
- 100 free credits with no credit card required
- Failed upstream calls cost 0 credits

## Features

- **AI Agent:** Intelligent agent powered by LangGraph and OpenAI.
- **LangGraph Workflow:** Agent node, tool node, and conditional edges.
- **MCP Integration:** Connect to Social Fetch's hosted MCP server.
- **Social Media Research:** Retrieve Instagram profiles, TikTok profiles, and Reddit search results.
- **Tool Calling:** Automatically selects tools based on user queries.
- **Streaming Responses:** Stream agent responses as they are generated.
- **TypeScript:** Fully implemented using TypeScript and Node.js.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Type-safe development |
| LangGraph | AI agent orchestration |
| LangChain | Agent tools and integrations |
| MCP | Model Context Protocol |
| Social Fetch | Social media data API |
| OpenAI | LLM provider |
| @socialfetch/sdk | Social Fetch TypeScript SDK |
| tsx | TypeScript execution |

## Architecture

The agent follows a tool-calling workflow:

1. User submits a natural-language query.
2. LangGraph sends the query to the AI agent.
3. The agent determines whether a tool is required.
4. If a tool is required, the workflow routes to the tool node.
5. The MCP-connected tools retrieve social media data through Social Fetch.
6. The tool results are returned to the agent.
7. The agent processes the results and generates the final response.

## Prerequisites

Before getting started, make sure you have:

- Node.js installed.
- npm installed.
- An OpenAI API key.
- A Social Fetch account and API credentials.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/devxpatel12/social_agent.git

cd social_agent
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
OPENAI_API_KEY=your_openai_api_key
SOCIALFETCH_API_KEY=your_socialfetch_api_key
```

Use the exact environment variable names expected by your implementation.

### 4. Configure Social Fetch MCP

Hosted MCP endpoint:

```text
https://api.socialfetch.dev/mcp
```

The Social Fetch hosted MCP server allows your AI agent to access available social media tools.

You can also install the TypeScript SDK:

```bash
npm install @socialfetch/sdk
```

Configure authentication according to the Social Fetch integration used in the project.

### 5. Run the application

Use the project's configured npm script to start the agent.

```bash
npm run dev
```

## Example Queries

Once the agent is running, try asking:

```text
Get the Instagram profile information for a particular username.
```

```text
Find recent Reddit discussions about AI agents.
```

```text
Get the TikTok profile information for a particular username.
```

The agent determines which available tool to call based on the user's request.

## Social Fetch Integration

This project uses Social Fetch's Hosted MCP Server to access social media data without manually integrating multiple platform-specific APIs.

**MCP Endpoint:**

```text
https://api.socialfetch.dev/mcp
```

**TypeScript SDK:**

```bash
npm install @socialfetch/sdk
```

Explore Social Fetch:

https://www.socialfetch.dev/?utm_source=youtube&utm_medium=creator&utm_campaign=patel_mern_mcp_dec2026

## Security

- Never commit your `.env` file.
- Never expose API keys in public repositories.
- Add `.env` to `.gitignore`.
- Use environment variables for sensitive credentials.
- Rotate exposed API keys immediately.

## Tutorial

Watch the complete step-by-step tutorial on YouTube:

**Build a Social Media AI Agent with LangGraph, TypeScript & MCP**

https://youtu.be/ikDX370CrUk

In this tutorial, we build the complete project from scratch and explore how LangGraph, TypeScript, LangChain, and MCP work together to create an AI-powered social media research agent.

## Sponsorship

This project is sponsored by **Social Fetch**.

Social Fetch provides a unified way to access 88+ social platforms through a single API key and hosted MCP server.

Get started with 100 free credits and no credit card required:

https://www.socialfetch.dev/?utm_source=youtube&utm_medium=creator&utm_campaign=patel_mern_mcp_dec2026

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
