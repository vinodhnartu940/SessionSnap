# Server Application Structure

This is the server-side application with a well-organized folder structure following best practices.

## Folder Structure

```
├── config/               # Configuration files and environment variables
├── controllers/         # Request handlers/controllers
├── middleware/         # Custom middleware functions
├── models/            # Database models/schemas
├── routes/            # Route definitions
├── services/         # Business logic
├── utils/            # Utility functions and helpers
├── tests/           # Test files
├── logs/           # Application logs
├── docs/           # Documentation files
├── public/         # Static files
└── index.js        # Application entry point
```

## Directory Descriptions

- **config/** - Contains configuration files, environment variables, and setup
- **controllers/** - HTTP request handlers that process incoming requests
- **middleware/** - Custom middleware functions (auth, validation, etc.)
- **models/** - Database models and schema definitions
- **routes/** - API route definitions and endpoints
- **services/** - Business logic and external service integrations
- **utils/** - Helper functions, constants, and utility code
- **tests/** - Unit tests, integration tests, and test utilities
- **logs/** - Application logs and error logs
- **docs/** - API documentation and other project documentation
- **public/** - Static files served by the application

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
- Copy `.env.example` to `.env`
- Update the variables as needed

3. Start the server:
```bash
npm start
``` 