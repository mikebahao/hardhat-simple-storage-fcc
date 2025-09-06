require("@nomicfoundation/hardhat-toolbox")
require("@nomicfoundation/hardhat-verify")
require("hardhat-gas-reporter")
// yarn hardhat coverage >> solidity coverage
require("solidity-coverage")
require("dotenv").config()

/** @type import('hardhat/config').HardhatUserConfig */

const SEPOLIA_RPC_URL =
  process.env.SEPOLIA_RPC_URL || "https://eth-sepolia/example"
const SEPOLIA_PRIVATE_KEY_1 = process.env.SEPOLIA_PRIVATE_KEY_1 || "0xkey"
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY || "key"
const COINMARKETCAP_API_KEY = process.env.COINMARKETCAP_API_KEY || "key"

module.exports = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      chainId: 11155111,
      url: SEPOLIA_RPC_URL,
      accounts: [SEPOLIA_PRIVATE_KEY_1],
    },

    // yarn hardhat node
    // yarn hardhat run scripts/deploy.js --network localhost
    // yarn hardhat console --network localhost
    localhost: {
      chainId: 31337,
      url: "http://127.0.0.1:8545/",
      // accounts: Thanks hardhat given!
    },
  },

  etherscan: {
    // Your API key for Etherscan
    // Obtain one at https://etherscan.io/
    apiKey: {
      sepolia: ETHERSCAN_API_KEY,
    },

    customChains: [
      {
        network: "sepolia",
        chainId: 11155111,
        urls: {
          apiURL: "http://api-sepolia.etherscan.io/api",
          browserURL: "https://sepolia.etherscan.io",
        },
      },
    ],
  },

  gasReporter: {
    enabled: true,
    outputFile: "gas-report.txt",
    noColors: true,

    // Failed to get token price from https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=ETH&CMC_PRO_API_KEY=3616b3dc-7d73-437f-9458-cd6fcacadfdf&convert=USD
    // Error was: Cannot read properties of undefined (reading 'ETH')
    // Reported price data is missing or incorrect

    // currency: "USD",
    // coinmarketcap: COINMARKETCAP_API_KEY,
    // L1Etherscan: ETHERSCAN_API_KEY,
  },
}
