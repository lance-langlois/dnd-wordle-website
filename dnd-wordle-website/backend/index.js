import 'dotenv/config'

export function getDay() {
    const launchDate = new Date('/');

    const utc = Date.now()

    const ms = 1000 * 60 * 60 * 24;

    return ms * Math.floor(utc / ms);
}


export function getDailyAnswers() {
    const EPOCH = getDay();
}
