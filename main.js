const prompt = require("prompt-sync")({ sigint: true });
const h = require("./hashmap");
const op = require("./operation");

let state = true;

const main = function () {
    console.log("1. Insert");
    console.log("2. update");
    console.log("3. view data");
    console.log("4. delete");
    console.log("5. view table");
    console.log("6. Exit");

    const hashTable = h.createObject(10);

    while (state) {
        const operation = prompt("Operation Number :");
        console.log(operation);

        switch (Number(operation)) {
            case 1:
                op.exeInsertion(hashTable);
                break;

            case 2:
                op.exeInsertion(hashTable);
                break;

            case 3:
                op.retrieveData(hashTable);
                break;

            case 4:
                op.deleteData(hashTable);
                break;

            case 5:
                console.table(hashTable.buckets);
                break;

            case 6:
                state = false;
                break;

            default:
                break;
        }
    }
};

main();
