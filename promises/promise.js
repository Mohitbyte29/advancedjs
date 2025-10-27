const pr = new Promise((resolve, reject ) => {
    setTimeout(() => {
        reject("Hey I Love You");
    }, 2000)
})


pr.then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err);
}).finally(() => {
    console.log("Don't Worry We all miss you!");
})


// Promise.all --> is used when you want to wait for all promises to complete successfully. Reject state will throw an error.

//          <--- Promise.all --->

const promise1 = new Promise((resolve, reject) => 
    setTimeout(() => resolve("First"), 2000)
);

const promise2 = new Promise((resolve, reject) => 
    setTimeout(() => resolve("Second"), 4000)
);

const promise3 = new Promise((resolve, reject) => 
    setTimeout(() => resolve("Third"), 2000)
);

Promise.all([promise1, promise2, promise3]) // give output in argument order
.then((values) => {
    console.log(values);
})
.catch((err) => {
    console.log(err);
})
.finally(() => {
    console.log("HI");
})

// Promise.allSettled --> is used when you want to wait for all promises to complete, regardless of success or failure, and get info about their outcomes.

//                 <--- Promise.allSettled --->

const promise4 = new Promise((resolve, reject) => 
    setTimeout(() => resolve("First"), 2000)
);

const promise5 = new Promise((resolve, reject) => 
    setTimeout(() => reject("Second"), 4000)
);

const promise6 = new Promise((resolve, reject) => 
    setTimeout(() => resolve("Third"), 2000)
);

Promise.allSettled([promise4, promise5, promise6]) // give output in argument order
.then((values) => {
    console.log(values);
})
.catch((err) => {
    console.log(err);
})
.finally(() => {
    console.log("HI");
})

// Promise.race --> When you are interested in the result of the first promise that completes, regardless of success or failure.

//                  <--- Promise.race --->

const promise7 = new Promise((resolve, reject) => 
    setTimeout(() => resolve("First"), 2000)
);

const promise8 = new Promise((resolve, reject) => 
    setTimeout(() => reject("Second"), 4000)
);

const promise9 = new Promise((resolve, reject) => 
    setTimeout(() => resolve("Third"), 1000)
);

Promise.race([promise7, promise8, promise9]) // give output in argument order

.then((values) => {
    console.log(values);
})
.catch((err) => {
    console.log(err);
})
.finally(() => {
    console.log("HI");
})





