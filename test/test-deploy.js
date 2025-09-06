const { ethers } = require("hardhat")
const { assert } = require("chai")

// yarn hardhat test >> run all tests
// yarn hardhat test --grep store >> run certain test

// describe("SimpleStorage", () => {})
describe("SimpleStorage", function () {
  let simpleStorageFactory, simpleStorage

  beforeEach(async function () {
    simpleStorageFactory = await ethers.getContractFactory("SimpleStorage")
    console.log("Deploying, please wait...")
    simpleStorage = await simpleStorageFactory.deploy()
    await simpleStorage.waitForDeployment()
    console.log(`SimpleStorageContract deployed to:${simpleStorage.target}`)
  })

  it("Should start with a favorite number of 0", async function () {
    const currentValue = await simpleStorage.retrieve()
    const expectedValue = "0"
    assert.equal(currentValue.toString(), expectedValue)
  })

  it("Should update when we call store", async function () {
    const transactionResponse = await simpleStorage.store("7")
    await transactionResponse.wait(1)

    const updatedValue = await simpleStorage.retrieve()
    const expectedValue = "7"
    assert.equal(updatedValue.toString(), expectedValue)
  })
})
