import express from 'express';
import cors from 'cors';
import {
    setSSEHeaders,
} from './middlewares/index.js';
import {
    setEventData,
    setEventName,
    setCustomEvent,
} from './helpers/index.js';
import {
    closeConnection
} from './helpers/connection.js';
const app = express();

app.use(cors());

app.get('/events', setSSEHeaders, (request, response) => {

    setEventName(res, 'customeEvent1');
    setEventData(res, 'customEvent1 message');
    setEventName(res, 'customeEvent2');
    setEventData(res, 'customeEvent2 message');
    setCustomEvent(res, 'customeEvent3', { message: 'customEvent3 message' });

    closeConnection(request, response);
});


app.listen(3000, () => {
    console.log('SSE server started on port 3000');
});