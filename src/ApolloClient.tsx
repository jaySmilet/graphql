import { ApolloClient, InMemoryCache } from "@apollo/client";
import {} from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import React from "react";

import { HttpLink } from "@apollo/client";

const client = new ApolloClient({
  link: new HttpLink({ uri: "https://countries.trevorblades.com/" }), // public GraphQL API
  cache: new InMemoryCache(),
});

const ApolloAppProvider = ({ children }: { children: React.ReactNode }) => {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export default ApolloAppProvider;
