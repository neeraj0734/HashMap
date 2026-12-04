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

const put = function (hashTable, key, value) {
    const { size, buckets } = hashTable;
    const hashValue = hashFunction(key);
    const buckIdx = getBucketIndex(hashValue, size);

    if (!buckets[buckIdx]) {
        buckets[buckIdx] = [];
    }

    for (const bucket of buckets[buckIdx]) {
        if (bucket[0] === key) {
            bucket[1] = value;
            return;
        }
    }

    buckets[buckIdx].push([key, value]);
};

const hashTable = createObject(10);

console.table(hashTable.buckets);
