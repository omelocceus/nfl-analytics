// base URL for the Ball Don't Lie API

const baseUrl = "https://api.balldontlie.io/nfl/v1";
// Helper function to make API requests

async function makeRequest(endpoint, params = {}) {
    const apiKey = process.env.ball_Dont_Lie_API_KEY;

    if (!apiKey) {
        throw new Error("Ball Don't Lie API key is missing");
    }
    // Constructing the full URL with query parameters
    const url = new URL(`${baseUrl}${endpoint}`);

    Object.keys(params).forEach(key => 
        url.searchParams.append(key, params[key]));

        console.log("Request URL:", url.toString()); // Log the request URL for debugging

    const options = {
        method: 'GET',
        headers: {
            'Authorization': apiKey
        },
        signal: AbortSignal.timeout(10000) // Set a timeout of 10 seconds
    };
    // Making the API request and handling errors
    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            const errorBody = await response.text();

            console.log("API response:", errorBody);

            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`Failed to retrieve data from ${endpoint}:`, error.message);
        throw error;
    }
}

// retrieve all teams

async function getTeams(){
    const endpoint = "/teams";
    return await makeRequest(endpoint);
}


async function main(){
    try {
        const games = await makeRequest("/games",{
            "seasons[]": 2026
        });

        console.log(JSON.stringify(games, null, 2));
        } catch (error) {
        console.error(error.message);
    }
}

main();