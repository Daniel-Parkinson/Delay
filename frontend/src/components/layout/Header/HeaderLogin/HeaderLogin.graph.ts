import { gql, TypedDocumentNode } from "@apollo/client";
import { CreateUserMutation, CreateUserMutationVariables, MeQuery, MeQueryVariables } from "./HeaderLogin.graph.generated";

const ADD_USER: TypedDocumentNode<CreateUserMutation, CreateUserMutationVariables> = gql`
  mutation CreateUser {
    createUser {
      forename
    }
  }
`;

const GET_USER: TypedDocumentNode<MeQuery, MeQueryVariables> = gql`
  query Me {
    me {
      forename
    }
  }
`;

export { ADD_USER, GET_USER };