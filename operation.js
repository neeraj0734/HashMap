const prompt = require("prompt-sync")({ sigint: true });
const h = require("./hashmap");

function completionStatus() {
    console.log("operation executed !");
    console.log("\n");
}

const exeInsertion = (hashTable) => {
    console.log("Operation inputs :");
    const key = prompt("key : ");
    const value = prompt("value : ");
    h.put(hashTable, key, value);

    completionStatus();
};

const retrieveData = (hashTable) => {
    console.log("Operation inputs :");

    const key = prompt("key : ");
    const data = h.get(hashTable, key);
    console.log("Data :", data);

    completionStatus();
};

const deleteData = (hashTable) => {
    console.log("Operation inputs :");

    const key = prompt("key : ");
    h.del(hashTable, key);
    console.log("Data :", data);

    completionStatus();
};

module.exports = {
    exeInsertion,
    retrieveData,
    deleteData,
};
