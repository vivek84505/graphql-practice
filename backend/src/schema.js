import gql from 'graphql-tag'
import {pool} from './db.js'

export const typeDefs = gql`\n\n
    type Game {id:ID!, title:String!, platform: [String!]!, reviews:[Review!]!}
    type Author { id:ID!, name:String!, verified:Boolean!, reviews:[Review!]!}
    type Review { id: ID!, rating: Int!, content: String!, authorId: ID!, gameId: ID!, author: Author!, game: Game! }

    input GameInput {title:String!, platform:[String!]!}
    input AuthorInput {name:String!, verified:Boolean!}
    input ReviewInput {rating:Int! , content:String!, authorId: ID!, gameId:ID! }


    type Query{
        games: [Game!]!
        game(id: ID!): Game
        authors: [Author!]!
        author(id: ID!): Author
        reviews: [Review!]!
        review(id: ID!): Review
    }
    type Mutation{
        createGame(input:GameInput!): Game!
        updateGame(id:ID!, input:GameInput!): Game!
        deleteGame(id:ID!): Boolean!

        createAuthor(input:AuthorInput!): Author!
        updateAuthor(id:ID!, input:AuthorInput): Author!
        deleteAuthor(id:ID!): Boolean!

        createReview(input:ReviewInput!): Review!
        updateReview(id:ID!, input: ReviewInput): Review!
        deleteReview(id:ID!): Boolean!

    }

`;

const gameSelect = 'SELECT id::text, title, platform FROM games';
const authorSelect = 'SELECT id::text, name, verified FROM authors';
const reviewSelect = 'SELECT id::text, rating, content, author_id::text AS "authorId", game_id::text AS "gameId" FROM reviews';



export const resolvers = {
    Query:{
        games:async () => (await pool.query(`${gameSelect} ORDER BY id`)).rows,
        game: async (_, {id}) => (await pool.query(`${gameSelect} WHERE id = $1`,[id])).rows[0] ?? null,
        authors:async () => (await pool.query(`${authorSelect} ORDER BY id`)).rows,
        author: async(_, {id}) => (await pool.query(`${authorSelect} where id =$1`,[id])).rows[0] ?? null,
        reviews: async () => (await pool.query(`${reviewSelect} ORDER BY id`)).rows,
        review:async (_, {id}) => (await pool.query(`${reviewSelect} WHERE id = $1`, [id])).rows[0] ?? null
 
    },
    Game: {
         reviews: async (game) => (await pool.query(`${reviewSelect} WHERE game_id=$1 ORDER BY id`, [game.id])).rows,
    },
    Author:{
        reviews: async(author) => (await pool.query(`${reviewSelect} WHERE author_id=$1 ORDER BY id`, [author.id])).rows,
    },
    Review:{
        author: async(review) => (await pool.query(`${authorSelect} WHERE id=$1`, [review.authorId])).rows[0],
        game: async(review) => (await pool.query(`${gameSelect} WHERE id=$1`,[review.gameId])).rows[0]

    },
    Mutation:{
        createGame: async (_, {input}) => (await pool.query('INSERT INTO games(title,platform) VALUES($1,$2) RETURNING id::text,title,platform', [input.title,input.platform])).rows[0],
        updateGame: async(_, {id, input}) => {
            const r = await pool.query('Update games SET title=$1, platform=$2 where id=$3 RETURNING id::text, title, platform', [input.title, input.platform,id]);
            if(!r.rowCount) throw new Error('Game not found'); 
            return r.rows[0];
        },
        deleteGame: async(_,{id}) => (await pool.query('DELETE FROM games WHERE id=$1',[id])).rowCount > 0,

        createAuthor: async(_,{input}) => (await pool.query('INSERT INTO authors(name,verified) VALUES ($1,$2) RETURNING id::text,name,verified', [input.name,input.verified])).rows[0],
        updateAuthor:async(_,{id,input}) => { 
            const r = await pool.query('Update authors SET name=$1, verified=$2 WHERE id=$3 RETURNING id::text,name,verified' , [input.name,input.verified,id]);
            if (!r.rowCount) throw new Error('Author not found'); 
            return r.rows[0]

        },
        deleteAuthor: async (_, {id}) => (await pool.query('DELETE FROM authors where id=$1',[id])).rowCount > 0,

        createReview: async(_, {input}) =>  (await pool.query('INSERT INTO reviews(rating,content,author_id,game_id) values($1,$2,$3,$4) RETURNING id::text,rating,content,author_id::text AS "authorId",game_id::text AS "gameId"', [input.rating,input.content,input.authorId,input.gameId])).rows[0],


        updateReview:async(_, {id,input}) => {
            const r = await pool.query('Update reviews SET rating=$1,content=$2,author_id=$3,game_id=$4 WHERE id=$5 RETURNING id::text,rating,content,author_id::text AS "authorId",game_id::text AS "gameId"', [input.rating,input.content,input.authorId,input.gameId,id])
            if (!r.rowCount) throw new Error('Review Not found'); 
            return r.rows[0]

        },
        deleteReview: async (_, {id}) => (await pool.query('DELETE FROM reviews where id =$1',[id])).rowCount > 0
    }
}