const request = require('request');

const geocode = (address, callback) => {
    const token = process.env.MAPBOX_ACCESS_TOKEN;

    if (!token) {
        return callback('Mapbox token is not configured', undefined);
    }

    const url = new URL(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json`
    );

    url.searchParams.set('access_token', token);
    url.searchParams.set('limit', '1');

    request({ url: url.toString(), json: true }, (error, response, body) => {
        if (error) {
            return callback('Unable to connect to location service', undefined);
        }

        const feature = body?.features?.[0];

        if (response.statusCode !== 200 || !feature) {
            return callback('Unable to find location. Try another search', undefined);
        }

        callback(undefined, {
            latitude: feature.center[1],
            longitude: feature.center[0],
            location: feature.place_name
        });
    });
};

module.exports = geocode;
