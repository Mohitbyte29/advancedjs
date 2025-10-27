// Callback hell also known as the Pyramid of Doom, refers to a situation in asynchronous JS programming where multiple nested callbacks are used to handle asynchronous operations. This often results in code that is difficult to read, understand, and maintain due to its deeply nested structure.

const getStudents = () => {
    setTimeout(() => {
        console.log("Hi 1");
        setTimeout(() => {
            console.log("Hi 2");
            setTimeout(() => {
                console.log("Hi 3");
                setTimeout(() => {
                    console.log("Hi 4");
                    setTimeout(() => {
                        console.log("Hi 5");
                    }, 1000)
                }, 1000)
            }, 1000)
        }, 1000)
    }, 1000)
}

getStudents();

// To prevent callback hell situation we use Promises

