import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { getEnveloped } from "./envelop";
import { createContext } from "./context";

async function startServer() {
  const { schema } = getEnveloped();

  const server = new ApolloServer({
    schema,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    context: createContext,
  });

  console.log(`🚀 Server ready at ${url}`);
}

startServer();
