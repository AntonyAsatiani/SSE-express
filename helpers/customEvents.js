import {
    DATA_BREAK_LINE,
    EVENT_BREAK_LINE,
    DATA_FIELD,
    EVENT_FIELD
} from '../helpers/consts.js';

export const setEventData = (res, data) => {
    res.write(`${DATA_FIELD}: ${JSON.stringify(data)}${DATA_BREAK_LINE}`);
};

export const setEventName = (res, eventName) => {
    res.write(`${EVENT_FIELD}: ${eventName}${EVENT_BREAK_LINE}`);
};

export const setCustomEvent = (res, eventName, data) => {
    setEventName(res, eventName);
    setEventData(res, data);
}