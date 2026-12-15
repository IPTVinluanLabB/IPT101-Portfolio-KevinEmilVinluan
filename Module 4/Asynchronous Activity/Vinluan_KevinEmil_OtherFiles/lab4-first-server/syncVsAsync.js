console.log("1. [Sync] Taking Customer A order...");
console.log("2. [Sync] Preparing Customer A coffee...");
setTimeout(() => {
    console.log("4. [Async Callback] Customer A coffee is ready after 5 seconds!");
}, 5000);
console.log("3. [Sync] Taking Customer B order right away!");
// Output Order: Line 1 -> Line 2 -> Line 3 (immediately) -> Line 4 (after 5 seconds)