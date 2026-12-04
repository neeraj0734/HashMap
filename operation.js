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
    console.time("taken time: ");
    const data = h.get(hashTable, key);
    console.time("taken time: ");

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

const linearSearch = function (data) {
    console.log("Operation inputs :");
    const key = prompt("key : ");

    console.time("linear search :");
    for (const element of data) {
        if (element[0] === key) {
            console.log(`Data :${element[1]}`);
            console.timeEnd("linear search :");
            console.log("\n");
            return;
        }
    }
    console.timeEnd("linear search :");

    completionStatus({ data: key, status: false });
};

module.exports = {
    exeInsertion,
    retrieveData,
    deleteData,
    linearSearch,
};
