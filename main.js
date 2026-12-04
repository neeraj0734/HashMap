const prompt = require("prompt-sync")({ sigint: true });
const h = require("./hashmap");
const op = require("./operation");
const gd = require("./generate_data");

let state = true;

const main = function () {
    console.log("_".repeat(30));
    console.log(" ".repeat(10) + " HASH MAP " + " ".repeat(10));
    console.log("_".repeat(30));

    console.log("1. Insert");
    console.log("2. update");
    console.log("3. view data");
    console.log("4. delete");
    console.log("5. view table");
    console.log("6. Linear search");
    console.log("7. Exit");

    const employeesData = gd.generateEmployees(10000000);
    const hashTable = h.createObject(100000);
    h.populateHashTable(hashTable, employeesData);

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
                console.timeEnd("taken time: ");
                break;

            case 4:
                op.deleteData(hashTable);
                break;

            case 5:
                console.table(hashTable.buckets);
                break;

            case 6:
                op.linearSearch(employeesData);
                break;

            case 7:
                state = false;
                break;

            default:
                break;
        }
    }
};

main();
