import cors from 'cors';
import express, { Application } from 'express';
import { connectDatabase } from './config/database';
import productRoutes from './routes/productRoutes';

const app: Application = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/products', productRoutes);

app.get('/health', (_req: express.Request, res: express.Response) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
      console.log(`Products API: http://localhost:${PORT}/products`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });

