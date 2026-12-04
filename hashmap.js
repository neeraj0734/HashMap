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

const get = function (hashTable, key) {
    const { size, buckets } = hashTable;
    const hashValue = hashFunction(key);
    const buckIdx = getBucketIndex(hashValue, size);

    if (!buckets[buckIdx]) {
        return undefined;
    }

    for (const entry of buckets[buckIdx]) {
        if (entry[0] === key) {
            return entry[1];
        }
    }

    return undefined;
};

const del = function (hashTable, key) {
    const { size, buckets } = hashTable;
    const hashValue = hashFunction(key);
    const buckIdx = getBucketIndex(hashValue, size);

    if (!buckets[buckIdx]) {
        return;
    }

    for (let idx = 0; idx < buckets[buckIdx].length; idx++) {
        if (buckets[buckIdx][idx][0] === key) {
            buckets[buckIdx].splice(idx, 1);
            return;
        }
    }
    return;
};

const hashTable = createObject(10);

console.table(hashTable.buckets);
