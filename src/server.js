import path from 'path';
import express from 'express';
import routes from './routes';

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use('/', routes);

// app.use((error, request, response, next) => {
//     console.log('request occurred');
//     response.write('test');
//     next(error);
// });

// app.use((request, response, next) => {
//     let error = new Error('Not Found');
//     error.status = 404;
//     next(error);
// });

export default app;