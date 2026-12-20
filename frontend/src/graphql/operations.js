import { gql } from '@apollo/client';

export const GET_GAMES = gql`query Games { games { id title platform } }`;
export const GET_AUTHORS = gql`query Authors { authors { id name verified } }`;
export const GET_REVIEWS = gql`query Reviews { reviews { id rating content authorId gameId author { id name verified } game { id title } } }`;
export const GAME_MUTATIONS = {
  create: gql`mutation CreateGame($input: GameInput!) { createGame(input: $input) { id } }`,
  update: gql`mutation UpdateGame($id: ID!, $input: GameInput!) { updateGame(id: $id, input: $input) { id } }`,
  delete: gql`mutation DeleteGame($id: ID!) { deleteGame(id: $id) }`,
};
export const AUTHOR_MUTATIONS = {
  create: gql`mutation CreateAuthor($input: AuthorInput!) { createAuthor(input: $input) { id } }`,
  update: gql`mutation UpdateAuthor($id: ID!, $input: AuthorInput!) { updateAuthor(id: $id, input: $input) { id } }`,
  delete: gql`mutation DeleteAuthor($id: ID!) { deleteAuthor(id: $id) }`,
};
export const REVIEW_MUTATIONS = {
  create: gql`mutation CreateReview($input: ReviewInput!) { createReview(input: $input) { id } }`,
  update: gql`mutation UpdateReview($id: ID!, $input: ReviewInput!) { updateReview(id: $id, input: $input) { id } }`,
  delete: gql`mutation DeleteReview($id: ID!) { deleteReview(id: $id) }`,
};
