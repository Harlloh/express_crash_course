import express from 'express';
import path from 'path'
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const port = process.env.port || 3000;
import posts from './routes/posts.js'
import logger from './middleware/logger.js';
import { ErrorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';

const app = express()

//Body Parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }))

app.use(express.static(path.join(__dirname, './public')));

//Logger
app.use(logger);


//Routes
app.use('/api/posts', posts)

app.use(notFound)



//Error Handler
app.use(ErrorHandler)


app.listen(port, () => {
    return console.log("server is running on", port)
})