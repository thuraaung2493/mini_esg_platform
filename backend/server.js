import cors from 'cors';
import express from 'express';
import { PORT } from './src/config/app.js';
import esgRoutes from './src/routes/esg.route.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', esgRoutes);

app.listen(PORT, () => {
  console.log(`ESG Backend listening at http://localhost:${PORT}`);
});
