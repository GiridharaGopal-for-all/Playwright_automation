for (let i = 2; i <= 20; i++) {
    let count = 0;

    for (let k = 2; k < i; k++) {
        if (i % k === 0) {
            count++;
            break;  // Not a prime, so stop checking
        }
    }

    if (count === 0) {
        console.log(i);  // Prime number
    }
}
