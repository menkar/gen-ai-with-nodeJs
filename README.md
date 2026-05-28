# Generative AI with Node.js

A simple Node.js project demonstrating a generative AI backend using Express and OpenAI.

## Project Overview

This repository contains a lightweight server application built with Node.js and Express. It is designed to support generative AI workflows and provides a starting point for integrating OpenAI APIs in a Node.js environment.

## Key Features

- Express-based HTTP server
- JSON request handling
- Integration-ready structure for OpenAI
- Simple project setup for local development

## Prerequisites

- Node.js 18.x or higher
- npm 10.x or higher

## Installation

1. Clone the repository:

```bash
git clone https://github.com/menkar/gen-ai-with-nodeJs.git
cd gen-ai-with-nodeJs
```

2. Install dependencies:

```bash
npm install
```

## Usage

### Start the server

```bash
node index.js
```

Then open:

```text
http://localhost:7000
```

### Run basic script

```bash
npm run basic
```

This command executes `src/basic.js` and can be used to test or extend the generative AI logic.

## Project Structure

- `index.js` - main Express server entry point
- `package.json` - project metadata, dependencies, and scripts
- `src/basic.js` - example script for generative AI logic
- `.gitignore` - ignored files and directories for Git

## Dependencies

- `express` - web framework for Node.js
- `openai` - OpenAI SDK for API integration

## Notes

- Make sure to add your OpenAI API credentials securely using environment variables or a secret manager.
- Do not hard-code API keys or other secrets in the repository or in the `README.md` file.
- Keep confidential values out of version control and use a `.env` file or secret store instead.
- Place the `.env` file in the project root, not inside `src/`.
- Use the provided `.env.example` as a secure template for environment variables.
- Update the server logic in `index.js` and `src/basic.js` as needed for your use case.

## Author

**Swapnil Menkar**

- Mobile: `8149005578`
- GitHub: https://github.com/menkar

---

If you would like, I can also help add `dotenv` support and a sample `.env.example` file for secure API key management.