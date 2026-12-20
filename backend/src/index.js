import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { typeDefs, resolvers } from './schema.js';
import { pool } from './db.js';

const app = express()
const server = new ApolloServer({typeDefs,resolvers})
await server.start()
app.use('/graphql', cors({origin:'http://localhost:3000'}), express.json(), expressMiddleware(server) )
app.get('/health',async(_req,res) => {
    try {
        await pool.query('Select 1');
        res.json({status : 'ok', database:'connected'}); 
    }
    catch {
        res.status(500).json({status:'error',database:'disconnected'})
    }

});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`GraphQL API ready at http://localhost:${port}/graphql`))

