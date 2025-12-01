import { DATA_BREAK_LINE } from './consts.js';
export const closeConnection = (req, res) => {

    req.on('close', () => {
        res.write(`data: Connection closed by server${DATA_BREAK_LINE}`);
        res.end();
    });

}