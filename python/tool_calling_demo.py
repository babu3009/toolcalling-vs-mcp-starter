import json
import os

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

MODEL = os.getenv("OPENAI_MODEL") or "replace_me"  # set OPENAI_MODEL in .env
client = OpenAI()

def get_weather(city: str) -> dict:
    # Demo stub. Replace with a real API call in production.
    return {"city": city, "temp_c": 28, "condition": "Partly cloudy"}

tools = [
    {
        "type": "function",
        "name": "get_weather",
        "description": "Get current weather for a city.",
        "parameters": {
            "type": "object",
            "properties": {
                "city": {"type": "string", "description": "City name, e.g., Bengaluru"}
            },
            "required": ["city"],
        },
    }
]

def main() -> None:
    if MODEL == "replace_me":
        raise SystemExit("Please set OPENAI_MODEL in .env to a model you have access to.")

    input_list = [{"role": "user", "content": "What is the weather in Bengaluru today?"}]

    # 1) Ask model with tool schemas
    response = client.responses.create(model=MODEL, tools=tools, input=input_list)

    # IMPORTANT: Add the model output items (including tool calls) back into the running input list
    input_list += response.output

    # 2) Execute tool calls
    for item in response.output:
        if item.type == "function_call" and item.name == "get_weather":
            args = json.loads(item.arguments)
            result = get_weather(args["city"])

            # 3) Provide tool output back with call_id
            input_list.append(
                {
                    "type": "function_call_output",
                    "call_id": item.call_id,
                    "output": json.dumps(result),
                }
            )

    # 4) Ask model again so it can produce the final answer
    final = client.responses.create(model=MODEL, tools=tools, input=input_list)
    print(final.output_text)

if __name__ == "__main__":
    main()
