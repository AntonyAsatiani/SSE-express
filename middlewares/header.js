import { HTTP_CONTENT_TYPE_SSE, HTTP_CACHE_CONTROL_NO_CACHE, HTTP_CONNECTION_KEEP_ALIVE } from "../helpers/consts";

export const setSSEHeaders = (_, res, next) => {
    res.setHeader('Content-Type', HTTP_CONTENT_TYPE_SSE);
    res.setHeader('Cache-Control', HTTP_CACHE_CONTROL_NO_CACHE);
    res.setHeader('Connection', HTTP_CONNECTION_KEEP_ALIVE);
    next();
};
