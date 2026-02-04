# Notes for learning

## for local testing we comment this line on .env, .env.example, etc for when Langsmith isn´t available:
LANGSMITH_TRACING_V2=true 

## we use thread_id for the Memory Saver
const config = { configurable: { thread_id: "thread name" } };

## 'User-Agent' simulates a web browser so the services can identify the app 
const response = await axios.get(input.endpoint, 
{
    timeout: 5000,
    headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
}});

