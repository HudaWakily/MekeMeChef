import ollama from 'ollama/browser'

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a 
user has and suggests a recipe they could make with some or all 
of those ingredients.

You don't need to use every ingredient they mention.
The recipe can include additional ingredients they didn't mention,
but try not to include too many extra ingredients.

Format your response in markdown to make it easier to render to a web page.
`

export async function getRecipeFromMistral(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")

    try {
        const response = await ollama.chat({
            model: "llama3.2",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                {
                    role: "user",
                    content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`
                },
            ],
            stream: false,
        })

        return response.message.content

    } catch (err) {
        console.error("Failed to generate recipe:", err)
    }
}