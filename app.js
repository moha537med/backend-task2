const readline = require("readline");
const api = require("./api");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter country name: ", (country) => {

    console.log("\nConnecting with Mapbox API......");

    api.apiLocation(country, (error, locationData) => {

        if (error) {
            console.log("Error:", error);
            rl.close();
            return;
        }

        console.log("\nLocation Data:");
        console.log("Country:", locationData.name);
        console.log("Latitude:", locationData.lat);
        console.log("Longitude:", locationData.lon);

        console.log("\nConnecting with Weather API......");

        api.forecast(locationData.lat, locationData.lon, (error, weatherData) => {

            if (error) {
                console.log("Error:", error);
                rl.close();
                return;
            }

            console.log("\n========== Weather Information ==========");
            console.log("Location:", weatherData.name);
            console.log("Country:", weatherData.country);
            console.log("Temperature:", weatherData.temperature, "°C");
            console.log("Weather Status:", weatherData.status);
            console.log("=========================================");

            rl.close();
        });
    });
});


// without user prompt

// api.apiLocation(process.argv[2] , (error , data)=> {

//     console.log("\nConnecting with Mapbpx api......");
    
//     console.log("Error : " , error === undefined ? "No Error found" : error);
//     console.log("Data : " , data === undefined ? "No Data found" : data);

//     console.log("\n==========================================\n");
//     console.log("Connecting with weather api......");

//     api.forecast(data.lat, data.lon, (error , data)=> {
//         console.log("Error : " , error === undefined ? "No Error found" : error);
//         console.log("Data : " , data === undefined ? "No Data found" : data);
//     })
// })




