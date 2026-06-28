const hre = require("hardhat");

async function main() {
  console.log("Deploying Voting contract...");

  const Voting = await hre.ethers.getContractFactory("Voting");
  const voting = await Voting.deploy();

  await voting.waitForDeployment();
  const address = await voting.getAddress();

  console.log("Voting contract deployed to:", address);
  console.log("Transaction hash:", voting.deploymentTransaction().hash);

  // Wait for a few block confirmations
  console.log("Waiting for block confirmations...");
  await voting.deploymentTransaction().wait(5);

  console.log("Deployment confirmed!");
  console.log("Contract address:", address);
  
  // Verify contract on Etherscan (if API key is provided)
  if (process.env.ETHERSCAN_API_KEY) {
    console.log("Verifying contract on Etherscan...");
    try {
      await hre.run("verify:verify", {
        address: address,
        constructorArguments: [],
      });
      console.log("Contract verified!");
    } catch (error) {
      console.error("Verification failed:", error.message);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
