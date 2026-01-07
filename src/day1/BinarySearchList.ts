export default function bs_list(haystack: number[], needle: number): boolean {
    // v1 and bad cuz of allocs by slice but izi to grasp

    // if (haystack.length === 0) return false;

    // let len = haystack.length;
    // let middle = len / 2;
    // let middleVal = haystack[Math.floor(middle)];

    // console.log("haystack: ", haystack);
    // console.log("middleval: ", middleVal);
    // console.log("needle: ", needle);

    // if (middleVal === needle) {
    //     return true;
    // }

    // if (middleVal > needle) {
    //     let arr = haystack.slice(0, middle);
    //     return bs_list(arr, needle);
    // }

    // if (middleVal < needle) {
    //     let arr = haystack.slice(middle + 1);
    //     return bs_list(arr, needle);
    // }

    // return false;

    let lo = 0;
    let hi = haystack.length;

    do {
        let m = Math.floor(lo + (hi - lo) / 2);
        let v = haystack[m];

        if (v === needle) {
            return true;
        } else if (v > needle) {
            hi = m;
        } else {
            lo = m + 1;
        }
    } while (lo < hi);

    return false;
}
