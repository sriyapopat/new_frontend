// Mock service layer. Returns Promises so it can be swapped for a real API later.
import {
  ALERTS,
  FRAUD_TREND,
  HEATMAP,
  KPI_DATA,
  RISK_CATEGORIES,
  TRANSACTIONS,
  VENDOR_BAR,
  VENDORS,
} from "@/services/mockData";

const wait = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const fetchKpis = async () => {
  await wait(450);
  return KPI_DATA;
};
export const fetchFraudTrend = async () => {
  await wait(550);
  return FRAUD_TREND;
};
export const fetchRiskCategories = async () => {
  await wait(500);
  return RISK_CATEGORIES;
};
export const fetchVendorBar = async () => {
  await wait(500);
  return VENDOR_BAR;
};
export const fetchHeatmap = async () => {
  await wait(500);
  return HEATMAP;
};
export const fetchAlerts = async () => {
  await wait(400);
  return ALERTS;
};
export const fetchVendors = async () => {
  await wait(450);
  return VENDORS;
};
export const fetchTransactions = async () => {
  await wait(600);
  return TRANSACTIONS;
};
