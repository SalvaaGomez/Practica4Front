import { gql } from "@apollo/client";

export const SEARCH_CHARACTERS = gql`
  query SearchCharacters($page: Int, $filter: FilterCharacter) {
    characters(page: $page, filter: $filter) {
      results {
        id
        image
        name
        status
        origin {
          name
        }
        species
      }
      info {
        count
        pages
        next
        prev
      }
    }
  }
`;

export const GET_CHARACTER = gql`
  query GetCharacter($characterId: ID!) {
    character(id: $characterId) {
      image
      name
      status
      origin{
        name
      }
      species
    }
  }
`;
