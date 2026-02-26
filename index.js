//PRICE of Crypto 



// Remember to write "npm install axios"
const axios = require('axios');

async function fetchPriceOnCoinGecko(coin, defaultCurrency) {
    try {
      const response = await axios.get(`https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=${defaultCurrency}`);
      return response.data[`${coin}`][defaultCurrency.toLowerCase()]
    } catch (error) {
      console.error(error);
    }
  }


//NOTION API INTEGRATION

const dotenv = require('dotenv');
const { Client } = require('@notionhq/client');
dotenv.config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID;
const databaseId2 = process.env.NOTION_DATABASE_ID_2;

async function findDatabase(YourdatabaseId, username) {
    try {
        const response = await notion.databases.query({
            database_id: YourdatabaseId,
            "filter": {
                "property": "ID",
                "rich_text": {
                    "contains": username
                }
            }
          });  
        return response.results[0].id;
    } catch (error){
        console.log(error.body);
    }
}


async function updateItem(databaseId, username, numberValue) {
    try {
      const response = await notion.pages.update({
        page_id: await findDatabase(databaseId, username), // Directly use returned value
        properties: {
          'Current Price': {
            number: numberValue,
          },
          'Last Changed': {
            type: 'date',
            date: {
              start: new Date().toISOString(),
            },
          },
        },
      });
      console.log(`Success update for: ${username}`);
    } catch (error) {
      console.error(error.body);
    }
}

  
async function fetchAndupdateCryptoPrices(YourdatabaseId,usernameCG,usernameNT,currency) {
    try {
        const currentItemprice = await fetchPriceOnCoinGecko(usernameCG,currency)
        //usdcurrentPricelist[username] = currentItemprice
        console.log(usernameNT, 'Current Price:', currentItemprice)
        await updateItem(YourdatabaseId,usernameNT,currentItemprice);


    } catch (error) {
        console.error("Error:", error);
    }
}


async function fetchBulk1(yourDatabaseId, currency) {
    const bulk1 = [
      { nameCG: 'bitcoin', nameNT: 'Bitcoin' },
      { nameCG: 'ethereum', nameNT: 'Ethereum' },
      { nameCG: 'dogecoin', nameNT: 'Dogecoin' },
      { nameCG: 'render-token', nameNT: 'Render' },
      { nameCG: 'pepe', nameNT: 'Pepe' },
    ];
    for (const { nameCG, nameNT } of bulk1) {
      await fetchAndupdateCryptoPrices(yourDatabaseId, nameCG, nameNT,currency);
    }
}


async function fetchBulk2(yourDatabaseId, currency) {
    const bulk2 = [
      { nameCG: 'beam-2', nameNT: 'Beam' },
      { nameCG: 'bonk', nameNT: 'Bonk' },
      { nameCG: 'trust-wallet-token', nameNT: 'Trust' },
      { nameCG: 'arkham', nameNT: 'Arkham' },
    ];
    for (const { nameCG, nameNT } of bulk2) {
      await fetchAndupdateCryptoPrices(yourDatabaseId, nameCG, nameNT,currency);
    }
}


async function fetchBulk3(yourDatabaseId, currency) {
    const bulk3 = [
      { nameCG: 'myro', nameNT: 'Myro' },
      { nameCG: 'cardano', nameNT: 'Cardano' },
      { nameCG: 'shiba-inu', nameNT: 'Shiba' },
      { nameCG: 'the-root-network', nameNT: 'Root' },
    ];
    for (const { nameCG, nameNT } of bulk3) {
      await fetchAndupdateCryptoPrices(yourDatabaseId, nameCG, nameNT,currency);
    }
}

async function fetchBulk4(yourDatabaseId, currency) {
  const bulk4 = [
    { nameCG: 'ondo-finance', nameNT: 'Ondo' },
    { nameCG: 'degen-base', nameNT: 'Degen' },
    { nameCG: 'uniswap', nameNT: 'Uniswap' }
    
  ];
  for (const { nameCG, nameNT } of bulk4) {
    await fetchAndupdateCryptoPrices(yourDatabaseId, nameCG, nameNT,currency);
  }
}

const { updatePieChart, queryPack, updateItems, updateSingleItem, queryDatabase, findDatabase2, lolly1,lolly2 } = require('./update.js');

async function ExecuteAll(runtimesplit,yourDatabaseId,yourDatabaseId2) {
    console.log("Initiating Bulk 1...");
    await new Promise(resolve =>  resolve(fetchBulk1(yourDatabaseId, "USD")));
    console.log("Bulk 1 completed!");


    console.log("Initiating Bulk 2...");
    await new Promise(resolve =>  setTimeout(() => resolve(fetchBulk2(yourDatabaseId, "USD")), runtimesplit));
    console.log("Bulk 2 completed!");
  
    

    console.log("Initiating Bulk 3...");
    await new Promise(resolve =>  setTimeout(() => resolve(fetchBulk3(yourDatabaseId, "USD")), runtimesplit));
    console.log("Bulk 3 completed!");

    console.log("Initiating Bulk 4...");
    await new Promise(resolve =>  setTimeout(() => resolve(fetchBulk4(yourDatabaseId, "USD")), runtimesplit));
    console.log("Bulk 4 completed!");

  
    console.log('Updating Pie Chart...');
    await updatePieChart(yourDatabaseId2) //currrently import functions work but the nested functions inside of it are not imported (NEED TO IMPORT ALL)
    console.log('Pie Chart update completed');


    console.log('It is finished');
}


  
////////////////////////////CODE EXECUTION/////////////////////////////////////

ExecuteAll(100000,databaseId,databaseId2)
//updatePieChart(databaseId2)

