async function getTeams(season){
    const apiKey = process.env.API_SPORTS_KEY;

    if (!apiKey){
        throw new Error("API Sports key is missing");
    }

    const url = `https://v1.american-football.api-sports.io/teams?league=1&season=${season}`;

    const options = {
        method: 'GET',
        headers:{
            'x-apisports-key': apiKey
        }
    }

    try{
        const response = await fetch(url,options)

        if (!response.ok){
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        return data;
    } catch (error){
            console.error("Failed to retrieve teams:", error.message);
            throw error;
    }

    

}

async function main() {
    try {
        const teams = await getTeams(2024);
        console.log(JSON.stringify(teams, null, 2));
    } catch (error) {
        console.error(error.message);
    }
}

main();