import axios from "axios";

const API_URL =
  "https://tuww8bk9xc.execute-api.us-east-1.amazonaws.com/Prod/weather";

export const getWeather = async (city) => {

  const response = await axios.get(
    `${API_URL}?city=${city}`
  );

  return response.data.current;

};