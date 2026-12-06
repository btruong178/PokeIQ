/**
 * @file Configures Express middleware and starts the HTTP server.
 * The root route returns a text greeting. The DynamoDB router is mounted at `/dynamoDB-api`.
 * @module Server
 */

import express from 'express';
import cors from 'cors';
import dynamodbApiRouter from './dynamodb/router.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to the Backend Server!');
});

app.use('/dynamoDB-api', dynamodbApiRouter);

const port = process.env.PORT;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});