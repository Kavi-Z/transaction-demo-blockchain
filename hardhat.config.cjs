require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.28",
  networks: {
    hardhat: { chainId: 1337 },
    ganache: {
      type: "http",
      url: "http://127.0.0.1:7545",
      accounts: [
        "0xc80d253a8b17319fda46fd8e3855b9e8ef67c21e6f6530ada7331176add0e21d"
      ]
    }
  }
};
