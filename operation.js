const prompt = require("prompt-sync")({ sigint: true });
const h = require("./hashmap");

function completionStatus(res) {
    if (res) {
        const { data, status } = res;
        if (!status) {
            console.log(`Data for key: ${data} does not exists!`);
        }
    } else {
        console.log("operation executed !");
    }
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

    if (data.status) {
        console.log("Data :", data.data);
    }

    completionStatus(data);
};

const deleteData = (hashTable) => {
    console.log("Operation inputs :");

    const key = prompt("key : ");
    const res = h.del(hashTable, key);

    completionStatus(res);
};

module.exports = {
    exeInsertion,
    retrieveData,
    deleteData,
};
