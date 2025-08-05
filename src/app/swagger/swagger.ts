import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Next.js Prisma API',
      version: '1.0.0',
    },
  },
  apis: ['./pages/api/*.ts'], // API files with Swagger comments
};

export const swaggerSpec = swaggerJsdoc(options);
