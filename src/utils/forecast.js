const request = require('request');

const forecast = (longitude, latitude, callback) => {
    const apiKey = process.env.WEATHERSTACK_API_KEY;

    if (!apiKey) {
        return callback('Weatherstack API key is not configured', undefined);
    }

    const url = new URL('https://api.weatherstack.com/current');

    url.searchParams.set('access_key', apiKey);
    url.searchParams.set('query', `${latitude},${longitude}`);
    url.searchParams.set('units', 'm');

    request({ url: url.toString(), json: true }, (error, response, body) => {
        if (error) {
            return callback('Unable to connect to weather service', undefined);
        }

        if (response.statusCode !== 200 || body?.error || !body?.current) {
            return callback(
                body?.error?.info || 'Unable to retrieve weather information',
                undefined
            );
        }

        const current = body.current;

        callback(undefined,
            `${current.weather_descriptions[0]}. It is currently ${current.temperature} degrees out. It feels like ${current.feelslike} degrees out. The humidity is ${current.humidity}%. There is a ${current.precip}% chance of rain.`
        );
    });
};

module.exports = forecast;
