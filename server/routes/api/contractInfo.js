const express = require('express');
const router = express.Router();
const { ethers } = require('ethers');
require('dotenv').config();

router.get('/', async (req, res) => {
  try {
    const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

    const daiAddress = '0x11fE4B6AE13d2a6055C8D9cF65c55bac32B5d844';
    const erc20Abi = [
      'function name() view returns (string)',
      'function symbol() view returns (string)',
      'function totalSupply() view returns (uint256)'
    ];

    const dai = new ethers.Contract(daiAddress, erc20Abi, provider);

    const [name, symbol, totalSupply] = await Promise.all([
      dai.name(),
      dai.symbol(),
      dai.totalSupply()
    ]);

    console.log('Contract info fetched successfully:');
    console.log({ name, symbol, totalSupply: totalSupply.toString() });

    res.json({ name, symbol, totalSupply: totalSupply.toString() });
  } catch (err) {
    console.error('Error fetching contract info:', err.message);
    res.status(500).json({ error: 'Failed to fetch contract info' });
  }
});

module.exports = router;
