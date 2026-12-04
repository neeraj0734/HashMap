const prompt = require("prompt-sync")({ sigint: true });
const h = require("./hashmap");

let state = true;

const main = function () {
    console.log("1. Insert");
    console.log("2. update");
    console.log("3. update");
    console.log("4. delete");
    console.log("5. view table");
    console.log("6. Exit");

    const hashTable = h.createObject(10);

    while (state) {
        const operation = prompt("Operation Number :");
        console.log(operation);

        switch (Number(operation)) {
            case 1:
                console.log("Insertion operation :");
                const key = prompt("key : ");
                const value = prompt("value : ");
                h.put(hashTable, key, value);
                console.log("Data inserted successfully!");
                break;

            case 2:
                break;

            case 3:
                break;

            case 4:
                console.table(hashTable.buckets);
                break;

            case 5:
                state = false;
                break;

            default:
                break;
        }
    }
};

main();
