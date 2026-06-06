import { ApolloServer } from '@apollo/server';
import { typeDefs } from './schema.ts'
import { resolvers } from './resolvers.ts'
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { expressMiddleware } from '@as-integrations/express5';
import { OAuth2Client } from 'google-auth-library';
import express from 'express';
import http from "http";
import cors from 'cors';
import type { TokenDetails } from './interfaces/token-details.interface.ts';
import type { Context } from './interfaces/context.interface.ts';
import fileUpload from "express-fileupload";
import imageRoutes from "./endpoints/images.ts";

const app = express();
const httpServer = http.createServer(app);

const server = new ApolloServer<Context>({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});

await server.start();

const client = new OAuth2Client();

async function getUserId(token: string): Promise<TokenDetails> {
  try {
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: '263931972861-d9h16l9d31510vc89mpcghsb30mejq5s.apps.googleusercontent.com'
    });
    const payload = ticket.getPayload();
    // This ID is unique to each Google Account, making it suitable for use as a primary key
    // during account lookup. Email is not a good choice because it can be changed by the user.
    
    return {
      googleId: payload['sub'],
      forename: payload['given_name'],
      surname: payload["family_name"],
      email: payload['email']
    }
    // If the request specified a Google Workspace domain:
    // const domain = payload['hd'];
  } 
  catch(e) {
    return null;
    // return {
    //   googleId: '',
    //   forename: '',
    //   surname: '',
    //   email: ''
    // }
  }
}

app.use(cors());

app.use(
  '/graphql',
  cors<cors.CorsRequest>(),
  express.json(),
  // expressMiddleware accepts the same arguments:
  // an Apollo Server instance and optional configuration options
  expressMiddleware(server, {
     context: async ({ req }) => ({tokenDetails: await getUserId(req.headers.authorization)}),
  }),
);

app.use(fileUpload());

app.use("/images", imageRoutes);

await new Promise<void>((resolve) =>
  httpServer.listen({ port: 4000 }, resolve),
);

console.log(`Server ready at http://localhost:4000/`);