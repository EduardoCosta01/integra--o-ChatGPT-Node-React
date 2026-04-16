const {Configuration, OpenAIApi} = require('openai');

module.exports = class OpenAI {
    
    static configuration() {
        const configuration = new Configuration({
            apiKey: process.env.OPEN_AI_KEY,
        });
        return new OpenAIApi(configuration);
    }

    static textCompletion({prompt}) {
        return {
            model: "text-davinci-003",
            prompt: `${prompt}`,
            max_tokens: 3500,
            temperature: 0.7,
            top_p: 1,
            frequency_penalty: 0,
            presence_penalty: 0,
        }
    }
}
