const hre = require("hardhat");

async function main() {
  console.log("Deploying NFT Marketplace contracts...");

  // Deploy NFT Contract
  console.log("Deploying MyNFT contract...");
  const MyNFT = await hre.ethers.getContractFactory("MyNFT");
  const myNFT = await MyNFT.deploy();
  await myNFT.waitForDeployment();
  const nftAddress = await myNFT.getAddress();
  console.log("MyNFT contract deployed to:", nftAddress);

  // Deploy Marketplace Contract
  console.log("Deploying NFTMarketplace contract...");
  const NFTMarketplace = await hre.ethers.getContractFactory("NFTMarketplace");
  const marketplace = await NFTMarketplace.deploy(nftAddress);
  await marketplace.waitForDeployment();
  const marketplaceAddress = await marketplace.getAddress();
  console.log("NFTMarketplace contract deployed to:", marketplaceAddress);

  // Wait for block confirmations
  console.log("Waiting for block confirmations...");
  await myNFT.deploymentTransaction().wait(5);
  await marketplace.deploymentTransaction().wait(5);

  console.log("Deployment confirmed!");
  console.log("NFT Contract Address:", nftAddress);
  console.log("Marketplace Contract Address:", marketplaceAddress);

  // Verify contracts on Etherscan (if API key is provided)
  if (process.env.ETHERSCAN_API_KEY) {
    console.log("Verifying contracts on Etherscan...");
    try {
      await hre.run("verify:verify", {
        address: nftAddress,
        constructorArguments: [],
      });
      console.log("MyNFT contract verified!");
    } catch (error) {
      console.error("MyNFT verification failed:", error.message);
    }

    try {
      await hre.run("verify:verify", {
        address: marketplaceAddress,
        constructorArguments: [nftAddress],
      });
      console.log("NFTMarketplace contract verified!");
    } catch (error) {
      console.error("NFTMarketplace verification failed:", error.message);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
