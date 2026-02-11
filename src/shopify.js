import Client from 'shopify-buy';

// 1. Initialize the client
const client = Client.buildClient({
  domain: 'leora-8897.myshopify.com', // I saw this URL in your screenshot
  storefrontAccessToken: 'db1fac0636865993e8c4f2fe91e15a4c' // <--- Paste the shpat_ token here
});

export default client;