async function generateVideo(promptData) {
  // Step 1: Add an API key below. Copy yesterday's API key from GChat.
  const apiKey = "..."

  // Step 2: Add the endpoint URL here.
  // Go to the OpenAI API documentation: https://platform.openai.com/docs/api-reference/
  // Add the POST request endpoint for creating videos using sora below. 

  const url = "..."

  // Create the 'options' object.
  // This object will contain the details needed to make the request
  // Step 3: Add request method
  // Step 4: Add the headers object with the keys Content-Type and Authorization. 
  // Step 5: Add the body (The actual body data will be an input from this function)
  const options = {

  }

  // Step 6: Add the options object as the second parameter in fetch()
  const response = await fetch(url);

  const data = await response.json();
  console.log(data); 
  return data;
}

// Step 7: Call the function with a data object
// It should return a video of a futuristic samurai walking through a neon-lit Tokyo alley as digital rain falls.
generateVideo({});

// Using the function above, create two new function calls for other POST requests. 
// Look at the API documentation to learn how to configure your promptData object. 
// You can use your own prompts, here are some prompts for inspiration: 
// "A lone astronaut drifts through the wreckage of an abandoned space station orbiting a red dwarf star."
// "Ancient ruins float in the sky, powered by forgotten alien technology"
// "A forgotten god reawakens in a temple deep within a jungle, vines parting as its eyes glow."
// "A spaceship made of crystal sails silently through a nebula of shifting colors."
// A team of explorers uncover a glowing organism beneath the ice of a frozen moon — the discovery changes everything."



// 1. Create a POST request to return 720x720 pixels video, that lasts 6 seconds.

// 2. Set up a POST request using the sora-1 model to generate video that lasts 10 seconds. 
