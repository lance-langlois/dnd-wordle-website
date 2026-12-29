import 'dotenv/config'

function getDay() {
    const utc = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), new Date().getUTCDate()));
    return utc;
}


function getDailyAnswers() {

    const day = getDay();
}
