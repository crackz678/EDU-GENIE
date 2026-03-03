// Improved JSON parsing and error handling

def generateQuiz(data) {
    try {
        // Attempt to parse the JSON response
        let parsedData = JSON.parse(data);
        if (!parsedData || typeof parsedData !== 'object') {
            throw new Error('Parsed data is not a valid object.');
        }
        // Process quiz data
        return createQuiz(parsedData);
    } catch (error) {
        console.error('Error parsing JSON:', error.message);
        // Handle the error accordingly
        return { error: 'There was an error generating the quiz. Please try again later.' };
    }
}

function createQuiz(data) {
    // Implement quiz creation logic
    let quiz = [];
    // ... (other quiz generation logic)
    return quiz;
}