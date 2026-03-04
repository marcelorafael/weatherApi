import type { VercelRequest, VercelResponse } from "@vercel/node";
import axios from "axios";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {

  try {

    const city = req.query.city as string;

    if (!city) {
      return res.status(400).json({
        error: "city is required"
      });
    }

    const apiKey = process.env.WEATHER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "API key not configured"
      });
    }

    const response = await axios.get(
      "https://api.weatherapi.com/v1/forecast.json",
      {
        params: {
          key: apiKey,
          q: city,
          days: 5,
          aqi: "no",
          alerts: "no"
        }
      }
    );

    return res.status(200).json(response.data);

  } catch (error: any) {

    if (error?.response) {
      return res.status(error.response.status).json(
        error.response.data
      );
    }

    return res.status(500).json({
      error: "Internal server error"
    });
  }
}