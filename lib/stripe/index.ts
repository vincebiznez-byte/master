import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2024-09-30.acacia"
});

export const planPriceMap = {
  free: null,
  pro: process.env.STRIPE_PRO_PRICE_ID || "price_pro_placeholder",
  team: process.env.STRIPE_TEAM_PRICE_ID || "price_team_placeholder"
};
