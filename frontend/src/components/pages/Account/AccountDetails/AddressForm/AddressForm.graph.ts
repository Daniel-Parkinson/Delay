import { gql, TypedDocumentNode } from "@apollo/client";
import { AddressMeQuery, AddressMeQueryVariables, EditUserMutation, EditUserMutationVariables } from "./AddressForm.graph.generated";

const GET_USER: TypedDocumentNode<AddressMeQuery, AddressMeQueryVariables> = gql`
  query AddressMe {
    me {
      forename
      surname
      email
      address {
        number
        name
        street
        town
        locality
        postcode
        country 
      }
    }
  }
`;

const SET_ADDRESS: TypedDocumentNode<EditUserMutation, EditUserMutationVariables> = gql`
  mutation EditUser($address: AddressInput!) {
    editUser(address: $address)
  }
`;

export { GET_USER, SET_ADDRESS};