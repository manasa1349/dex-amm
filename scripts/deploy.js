const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with account:", deployer.address);
  console.log(
    "Account balance:",
    (await deployer.getBalance()).toString()
  );

  // Deploy Mock Tokens
  const MockERC20 = await ethers.getContractFactory("MockERC20");

  const tokenA = await MockERC20.deploy("Token A", "TKA");
  await tokenA.deployed();

  const tokenB = await MockERC20.deploy("Token B", "TKB");
  await tokenB.deployed();

  console.log("Token A deployed to:", tokenA.address);
  console.log("Token B deployed to:", tokenB.address);

  // Deploy DEX
  const DEX = await ethers.getContractFactory("DEX");
  const dex = await DEX.deploy(tokenA.address, tokenB.address);
  await dex.deployed();

  console.log("DEX deployed to:", dex.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });