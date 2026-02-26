//PRICE of Crypto 

// Remember to write "npm install axios"


//NOTION API INTEGRATION

const dotenv = require('dotenv');
const { Client } = require('@notionhq/client');
dotenv.config();

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID_2;



const usdSpentData = {};
const usdCurrentValueData = {};


async function queryDatabase_checkrawdata(YourdatabaseId, username) {
  try {
    const response = await notion.databases.query({
      database_id: YourdatabaseId,
      filter: {
        property: "ID",
        rich_text: {
          contains: username
        }
      }
    });

    // 🔍 Log the entire raw response
    console.log("🔍 Raw Notion Response:");
    console.log(JSON.stringify(response, null, 2));

    // Optional: continue with your original logic
    const usdSpent = response.results[0].properties['(CHECK) USD spent'].formula.number;
    const usdCurrentValue = parseFloat(response.results[0].properties['(CHECK) Current Value'].formula.number);

    usdSpentData[username] = usdSpent;
    console.log(username, "USD Spent:", usdSpent);

    usdCurrentValueData[username] = usdCurrentValue;
    console.log(username, "USD Current Value:", usdCurrentValue);

  } catch (error) {
    console.error("❌ Error:", error.body || error.message);
  }
}


async function queryDatabase(YourdatabaseId, username) {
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

    // Extract the USD spent value
    const usdSpent = response.results[0].properties['(CHECK) USD spent'].formula.number;
    const usdCurrentValue = parseFloat(response.results[0].properties['(CHECK) Current Value'].formula.number);

    
    // Update the object with username as key and usdSpent as value
    usdSpentData[username] = usdSpent;
    console.log(username, "USD Spent:", usdSpent); // Log for each username
   
    usdCurrentValueData[username] = usdCurrentValue;
    console.log(username, "USD Current Value:", usdCurrentValue); // Log for each username


  } catch (error) {
    console.log(error.body);
  }
}



async function queryPack(YourdatabaseId) {
  const currencies = ['Bitcoin', 'Ethereum', 'Dogecoin', 'Myro', 'Cardano', 'Root', 'Shiba', 'Beam', 'Bonk', 'Trust', 'Arkham', 'Render', 'Pepe','Ondo','Degen','Uniswap'];

  for (const currency of currencies) {
    await queryDatabase(YourdatabaseId, currency);
  }


}

// Call the function with the database ID




async function findDatabase2(YourdatabaseId, username) {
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

async function updateSingleItem(YourdatabaseId, username) {
  // Combine logic from updateSingleItem1 and updateSingleItem2 with any necessary modifications
  const pageId = await findDatabase2(YourdatabaseId, username);

  try {
    const response = await notion.pages.update({
      page_id: pageId,
      properties: {
        // Update properties based on usdSpentData and usdCurrentValueData
        '(Number) USD spent': {
          number: usdSpentData[username],
        },
        '(Number) Current Value': {
          number: usdCurrentValueData[username],
        },
      },
    });
    console.log(`Success update for ${username}`);
  } catch (error) {
    console.log(error.body);
  }
}

async function updateItems(YourdatabaseId) {
  const itemsToUpdate = ['Bitcoin', 'Ethereum', 'Dogecoin', 'Myro', 'Cardano', 'Root', 'Shiba', 'Beam', 'Bonk', 'Trust', 'Arkham', 'Render', 'Pepe','Ondo','Degen','Uniswap'];
  for (const item of itemsToUpdate) {
    await updateSingleItem(YourdatabaseId, item);
  }
}



async function updatePieChart(YourdatabaseId) {
  try {
    console.log("Starting queryPack...");
    await queryPack(YourdatabaseId);
    console.log("queryPack finished!");  // Indicate completion

    console.log("Starting updateItems...");
    await updateItems(YourdatabaseId);
    console.log("updateItems completed!");  // Indicate completion
  } catch (error) {
    console.error("Error during update:", error);
    // Handle the error appropriately (e.g., log more details, retry)
  }
}


function lolly1(number) {
  try {
    console.log("START");
    console.log(number);
    console.log("END");

  } catch (error) {
    console.error("Error during update:", error);
    // Handle the error appropriately (e.g., log more details, retry)
  }
}



function lolly2(number) {
  try {
    console.log("START");
    console.log(number*2);
    console.log("END");
    lolly1(number)
  } catch (error) {
    console.error("Error during update:", error);
    // Handle the error appropriately (e.g., log more details, retry)
  }
}



module.exports = { updatePieChart, queryPack, updateItems, updateSingleItem, queryDatabase, findDatabase2, lolly1,lolly2 };

////////////////////////////CODE EXECUTION/////////////////////////////////////

