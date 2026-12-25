async function getTeams(teamId) {
    const API_KEY = process.env.STATPAD_API_KEY;

    if (!API_KEY) {
        throw new Error("StatPad API key is missing");
    }

    const url = "https://api.statpad.dev/v1/nfl/teams?limit=100";

    const options = {
        method: "GET",
        headers: {
            Authorization: `Bearer ${API_KEY}`
        }
    };

    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Failed to retrieve team:", error.message);
        throw error;
    }
}


async function getTeam(teamId) {
    const API_KEY = process.env.STATPAD_API_KEY;

    if (!API_KEY) {
        throw new Error("StatPad API key is missing");
    }

    const url = `https://api.statpad.dev/v1/nfl/teams/${teamId}`;

    const options = {
        method: "GET",
        headers: {
            Authorization: `Bearer ${API_KEY}`
        }
    };

    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Failed to retrieve team:", error.message);
        throw error;
    }
}


async function main() {
    try {
        const team = await getTeam(
            "01a1cd8e-960c-7373-937c-5bfd575652c5"
        );

        console.log(JSON.stringify(team, null, 2));

    } catch (error) {
        console.error(error.message);
    }
}

main();
