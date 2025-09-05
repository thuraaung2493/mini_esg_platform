import * as esgService from '../services/esg.service.js';

export const addTransaction = async (req, res) => {
  try {
    const { date, type, item, weight, location } = req.body;

    const newTransaction = await esgService.createTransaction({
      date,
      type,
      item,
      weight: parseFloat(weight),
      location,
    });
    res.status(201).send({
      message: 'Transaction added successfully.',
      transaction: newTransaction,
    });
  } catch (error) {
    console.error('Controller Error - addTransaction:', error);
    res.status(500).send({ error: 'Failed to add transaction.' });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const { type, location, startDate, endDate } = req.query;

    const transactions = await esgService.getTransactions({
      type,
      location,
      startDate,
      endDate,
    });
    res.status(200).send(transactions);
  } catch (error) {
    console.error('Controller Error - getTransactions:', error);
    res.status(500).send({ error: 'Failed to fetch transactions.' });
  }
};

export const generateSummary = async (req, res) => {
  try {
    const { transactions } = req.body;
    const summary = await esgService.generateSummary(transactions);
    res.status(200).send({ summary });
  } catch (error) {
    console.error('Controller Error - generateSummary:', error);
    res.status(500).send({ error: 'Failed to generate AI summary.' });
  }
};

export const filterTransactions = async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }
  const filters = await esgService.naturalLanguageToFilter(query);
  console.log(
    `Natural language query "${query}" converted to filters:`,
    filters
  );
  res.json(filters);
};
