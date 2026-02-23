require('dotenv').config();
const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const cors = require('cors');
const connectDB = require('./config/db');
const typeDefs = require('./graphql/schema');
const resolvers = require('./graphql/resolvers');
const uploadRouter = require('./routes/upload');

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  await connectDB();

  const app = express();
  app.use(cors());

  app.use('/api', express.json());
  app.use('/api', uploadRouter);

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => ({ req }),
    formatError: (err) => {
      try {
        const parsed = JSON.parse(err.message);
        return {
          message: parsed.message || err.message,
          code: parsed.code,
          errors: parsed.errors,
        };
      } catch {
        return { message: err.message };
      }
    },
  });

  await server.start();
  server.applyMiddleware({ app, path: '/graphql' });

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  app.listen(PORT, () => {
    console.log('Server running on port', PORT);
    console.log(`GraphQL (Postman): POST http://localhost:${PORT}${server.graphqlPath}`);
    console.log(`Photo upload (Postman): POST http://localhost:${PORT}/api/upload-photo`);
  });
};

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
