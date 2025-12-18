from mcp.server.fastmcp import FastMCP

# Initialize FastMCP server
mcp = FastMCP("weather-mcp-python")

@mcp.tool()
def get_weather(city: str, unit: str = "celsius") -> dict:
    """Get current weather for a city (demo stub)."""
    temp_c = 28

    u = (unit or "celsius").lower()
    if u.startswith("f"):
        temp_f = (temp_c * 9 / 5) + 32
        return {"city": city, "temp_f": round(temp_f, 1), "condition": "Partly cloudy"}

    return {"city": city, "temp_c": temp_c, "condition": "Partly cloudy"}

def main() -> None:
    # STDIO transport: do not write to stdout (no print statements)
    mcp.run(transport="stdio")

if __name__ == "__main__":
    main()
