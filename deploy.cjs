const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);

  // 1) Deploy ALD token
  const RewardToken = await hre.ethers.getContractFactory("RewardToken");
  const token = await RewardToken.deploy();
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("ALD Token:", tokenAddress);

  // 2) Deploy crowdfunding
  const rewardRate = 100n; // 1 ETH -> 100 ALD (with 18 decimals)
  const CrowdFund = await hre.ethers.getContractFactory("CrowdFund");
  const cf = await CrowdFund.deploy(tokenAddress, rewardRate);
  await cf.waitForDeployment();
  const cfAddress = await cf.getAddress();
  console.log("CrowdFund:", cfAddress);

  // 3) Set minter
  const tx = await token.setMinter(cfAddress);
  await tx.wait();
  console.log("Minter set.");

  // 4) Export ABI + addresses for frontend
  const outDir = path.join(__dirname, "..", "frontend", "abi");
  fs.mkdirSync(outDir, { recursive: true });

  const tokenArtifact = await hre.artifacts.readArtifact("RewardToken");
  const cfArtifact = await hre.artifacts.readArtifact("CrowdFund");

  fs.writeFileSync(path.join(outDir, "RewardToken.json"), JSON.stringify(tokenArtifact.abi, null, 2));
  fs.writeFileSync(path.join(outDir, "CrowdFund.json"), JSON.stringify(cfArtifact.abi, null, 2));
  fs.writeFileSync(
    path.join(outDir, "addresses.json"),
    JSON.stringify(
      { network: "sepolia", chainId: 11155111, token: tokenAddress, crowdFund: cfAddress, rewardRate: rewardRate.toString() },
      null,
      2
    )
  );

  console.log("Exported to frontend/abi/");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
