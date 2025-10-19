import serverless from 'serverless-http';
import express from 'express';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!' });
});

export const handler = serverless(app);
