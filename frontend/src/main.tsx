import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.scss'
import App from './App.tsx'
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { SetContextLink } from "@apollo/client/link/context";

const httpLink = new HttpLink({
  uri: `${import.meta.env.VITE_API_BASE}/graphql`,
});

const authLink = new SetContextLink(({ headers }) => {
  // get the authentication token from local storage if it exists
  const token = localStorage.getItem("token");
  // return the headers to the context so httpLink can read them
  return {
    headers: {
      ...headers,
      authorization: token ? token : "",
    },
  };
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});


createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <BrowserRouter>
      <ApolloProvider client={client}>
        <GoogleOAuthProvider clientId="263931972861-d9h16l9d31510vc89mpcghsb30mejq5s.apps.googleusercontent.com">
          <App />
        </GoogleOAuthProvider>
      </ApolloProvider>
    </BrowserRouter>
  // </StrictMode>,
)