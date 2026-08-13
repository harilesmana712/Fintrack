import { buildApp } from './app.js';
import { env } from './config/env.js';
import { testDbConnection } from './config/database.js';

const start = async () => {
  try {
    await testDbConnection();
    const app = await buildApp();
    
    await app.listen({ port: env.PORT, host: '0.0.0.0' });
    console.log(`🚀 FinTrack server is running on http://localhost:${env.PORT}`);
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

start();
