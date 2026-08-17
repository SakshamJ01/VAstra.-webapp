import 'dotenv/config';
import { app } from './app.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT || 5000);
void connectDatabase();
app.listen(port, () => console.info(`VAStra API listening on http://localhost:${port}`));
