const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contract with account:", deployer.address);

  const SimpleTransfer = await hre.ethers.getContractFactory("SimpleTransfer");
  const contract = await SimpleTransfer.deploy(); // deploy already waits in v6
  await contract.waitForDeployment(); // <-- v6 method to wait for deployment

  console.log("Contract deployed at:", contract.target); // use contract.target in v6
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
