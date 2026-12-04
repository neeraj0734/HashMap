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

const populateHashTable = function (hashTable, data) {
    const { size, buckets } = hashTable;

    for (const element of data) {
        const hashValue = hashFunction(element[0]);
        const buckIdx = getBucketIndex(hashValue, size);

        if (!buckets[buckIdx]) {
            buckets[buckIdx] = [];
        }

        buckets[buckIdx].push([element[0], element[1]]);
    }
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
        return { data: key, status: false };
    }

    for (const entry of buckets[buckIdx]) {
        if (entry[0] === key) {
            return { data: entry[1], status: true };
        }
    }

    return { data: key, status: false };
};

const del = function (hashTable, key) {
    const { size, buckets } = hashTable;
    const hashValue = hashFunction(key);
    const buckIdx = getBucketIndex(hashValue, size);

    if (!buckets[buckIdx]) {
        return { data: key, status: false, opCode: 4 };
    }

    for (let idx = 0; idx < buckets[buckIdx].length; idx++) {
        const bucket = buckets[buckIdx];
        if (bucket[idx][0] === key) {
            bucket.splice(idx, 1);
            return { data: bucket[idx], status: true, opCode: 4 };
        }
    }

    return { data: key, status: false, opCode: 4 };
};

module.exports = {
    populateHashTable,
    createObject,
    get,
    del,
    put,
};
