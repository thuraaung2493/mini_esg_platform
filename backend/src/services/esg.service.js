import axios from 'axios';
import prisma from '../../prismaClient.js';
import { GEMINI_API_KEY, GEMINI_API_URL } from '../config/gemini.js';

// Function to handle exponential backoff for API calls
const withBackoff = async (fn, retries = 5, delay = 1000) => {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) {
      throw error;
    }
    console.warn(`Attempt failed. Retrying in ${delay}ms...`);
    await new Promise((resolve) => setTimeout(resolve, delay));
    return withBackoff(fn, retries - 1, delay * 2);
  }
};

export const createTransaction = async (data) => {
  return prisma.transaction.create({
    data: {
      ...data,
      date: new Date(data.date),
    },
  });
};

export const getTransactions = async ({
  type,
  location,
  startDate,
  endDate,
}) => {
  console.log(location);
  return prisma.transaction.findMany({
    where: {
      ...(type && { type }),
      ...(location && { location }),
      ...(startDate && { date: { gte: new Date(startDate) } }),
      ...(endDate && { date: { lte: new Date(endDate) } }),
    },
    orderBy: { date: 'desc' },
  });
};

export const generateSummary = async (transactions) => {
  const geminiApiKey = GEMINI_API_KEY;
  if (!geminiApiKey) {
    throw new Error('Gemini API key is not configured.');
  }
  const geminiApiUrl = `${GEMINI_API_URL}&key=${geminiApiKey}`;

  const prompt = `Based on the following ESG transaction data, provide a concise, single-paragraph summary of the organization's performance. Focus on key metrics like total waste, recycling rate, and any observed trends. The data is an array of objects: ${JSON.stringify(
    transactions
  )}.`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    tools: [{ google_search: {} }],
    systemInstruction: {
      parts: [
        {
          text: 'You are a world-class ESG analyst. Provide a concise, single-paragraph summary of the key findings in a professional and accessible tone.',
        },
      ],
    },
  };

  const response = await withBackoff(() => axios.post(geminiApiUrl, payload));
  return response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
};

export const naturalLanguageToFilter = async (query) => {
  const geminiApiKey = GEMINI_API_KEY;
  if (!geminiApiKey) {
    throw new Error('Gemini API key is not configured.');
  }
  const geminiApiUrl = `${GEMINI_API_URL}&key=${geminiApiKey}`;

  const systemPrompt = `Convert the following natural language query into a JSON object with optional keys: "type" (string, e.g., "Waste", "Recycling", "Donation"), "location" (string), "startDate" (string in YYYY-MM-DD format), and "endDate" (string in YYYY-MM-DD format). If a field is not specified, omit it from the JSON. Respond with only the JSON object. Example: For "show me waste transactions from Chicago last month", the output should be {"type": "Waste", "location": "Chicago", "startDate": "2023-08-01", "endDate": "2023-08-31"}. Current date is ${new Date()
    .toISOString()
    .slice(0, 10)}.`;

  const payload = {
    contents: [{ parts: [{ text: query }] }],
    generationConfig: {
      responseMimeType: 'application/json',
    },
    systemInstruction: { parts: [{ text: systemPrompt }] },
  };

  const response = await withBackoff(() => axios.post(geminiApiUrl, payload));
  return JSON.parse(
    response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
  );
};
