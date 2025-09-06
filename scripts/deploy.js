// sychronous [solidity]
// asynchronous [javascript]

// yarn add -D prettier prettier-plugin-solidity
// >> add two files .prettierrc and .prettierignore for prettier config
// corepack enable >> activate yarn package manager
// yarn add -D hardhat >> add hardhat as a dev dependency
// yarn hardhat --init >> create a sample hardhat project
// yarn hardhat compile >> compile the contracts
// yarn hardhat node >> run a local blockchain node
// yarn hardhat run scripts/deploy.js --network localhost
// yarn hardhat test >> run the tests
// yarn hardhat clean >> reset arifacts and cache and recompile solidity

const { ethers, run, network } = require("hardhat")

async function main() {
  const SimpleStorageFactory = await ethers.getContractFactory("SimpleStorage")
  console.log("Deploying, please wait...")
  const simpleStorage = await SimpleStorageFactory.deploy()
  await simpleStorage.waitForDeployment()
  console.log(`SimpleStorageContract deployed to:${simpleStorage.target}`)

  if (network.config.chainId === 11155111 && process.env.ETHERSCAN_API_KEY) {
    // wait for 6 block confirmations
    console.log("Waiting for block confirmations...")
    await simpleStorage.deploymentTransaction().wait(6)
    await verify(simpleStorage.target, [])
  }

  const currentFavoriteNumber = await simpleStorage.retrieve()
  console.log(`Current favorite number:${currentFavoriteNumber.toString()}`)

  const transactionResponse = await simpleStorage.store("7")
  await transactionResponse.wait(1)

  const updatedFavoriteNumber = await simpleStorage.retrieve()
  console.log(`Updated favorite number:${updatedFavoriteNumber.toString()}`)
}

async function verify(contractAddress, args) {
  console.log("Verifying contract...")
  try {
    await run("verify:verify", {
      address: contractAddress,
      constructorArguments: args,
    })
  } catch (e) {
    if (e.message.toLowerCase().includes("already verified")) {
      console.log("Already Verified!")
    } else {
      console.log(e)
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
