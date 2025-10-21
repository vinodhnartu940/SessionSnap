const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Node Swagger API with swagger-jsdoc",
      version: "1.0.0",
      description: "Auto-generated Swagger docs with swagger-jsdoc",
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local server",
      },
    ],
  },
  apis: ["../../server/routes/*.js"], // JSDoc comments path
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;
