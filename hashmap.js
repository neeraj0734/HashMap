const createObject = function (size) {
    return {
        size,
        buckets: Array(size),
    };
};

const getBucketIndex = function (hashValue, hashTableSize) {
    return hashValue % hashTableSize;
};

const hashFunction = function (key) {
    let hashValue = 0;

    for (let idx = 0; idx < key.length; idx++) {
        hashValue = hashValue * 31 + key.charCodeAt(idx);
    }

    return hashValue;
};

const hashTable = createObject(10);

console.table(hashTable.buckets);
