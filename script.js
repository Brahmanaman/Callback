//callback functions

// function func1(callbackLevel1) {
//     callbackLevel1(function level2(callbackLevel3) {
//         callbackLevel3(function level4() {
//             console.log("level4");
//         });
//     });
// }


// func1(function level1(callbackLevel2) {
//     callbackLevel2(function level3(callbackLavel4) {
//         callbackLavel4();
//     });
// });

// * Easy Level

/*
    function greet(callbackLevel1) {
        callbackLevel1()
    }

    greet(function level() {
        console.log("hello")
    })
*/

/*
    function testMath(num1, num2, callbackLevel1) {
        let totalSum = num1 + num2;
        callbackLevel1("total sum = " + totalSum)
    }

    testMath(10, 20, function (result) {
        console.log(result);
    })
*/

/*
    function printMessage(message, callbackLevel1) {
    setTimeout(() => {
        callbackLevel1(message);
    }, 1000)}

    printMessage("kya haal hai", function (message) {
        console.log(message);
    })

 */

/*
    function processArray(arr, callback) {
    arr.forEach(element => {
        callback(element);
    });
    }

    processArray([1, 2, 3, 4, 5], function (elem) {
    console.log(elem)
    })
*/


/*
    function checkAge(age, callback) {
        if (age >= 18) {
            callback("you are eligible to give vote");
        }
        else {
            callback("you are under age");
        }
    }

    checkAge(17, function (message) {
        console.log(message);
    })
*/

// ? Medium Level

/*
    function divide(a, b, callback) {
        if (b == 0) {
            return callback(new Error("Division by zero is not allowed"), null);
        }
        callback(null, a / b);
    }

    divide(10, 10, function (error, result) {
        if (error) {
            return console.log(error);
        }
        console.log(result);
    })
*/

/*
    function login(username, password, callback) {
        if (username == "amansharma@gmail.com" && password == "aman@123?") {
            callback("you are successfully loggedIn");
        }
        else{
            callback("username or password is incorrect");
        }
    }

    login("amansharma@gmail.com", "aman@123?", function (output) {
        console.log(output);
    })

*/

/*
    function askUserName(callback) {
        setTimeout(() => {
            console.log("Asking for username");
            callback("amansharma@gmail.com");
        }, 1000);
    }

    function askPassword(callback) {
        setTimeout(() => {
            console.log("Asking for password");
            callback("aman@123?");
        }, 1000);
    }

    function login(username, password, callback) {
        if (username == "amansharma@gmail.com" && password == "aman@123?") {
            return callback("you are successfully loggedIn", null);
        }

        callback(null, new Error("username or password is incorrect"));

    }

    askUserName(function (username) {
        askPassword(function (password) {
            login(username, password, function (result, err) {
                if (err) {
                    return console.log(err);
                }
                console.log(result);
            })
        })
    })
*/

/*
    function myFilter(arr, callback) {

        let result = arr.filter((elem) => {
            return elem < 5;
        })

        setTimeout(function () {
            callback(result);
        }, 2000)

    }

    myFilter([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], function (result) {
        console.log(result);
    })
*/

// function cb1(done) {
//     setTimeout(() => {
//         console.log("callback 1");
//         done();
//     }, 1000);
// }

// function cb2(done) {
//     setTimeout(() => {
//         console.log("callback 2");
//         done();
//     }, 1000);
// }

// function cb3(done) {
//     setTimeout(() => {
//         console.log("callback 3");
//         done();
//     }, 1000);
// }

// function runInOrder(cb1, cb2, cb3) {
//     cb1(function () {
//         cb2(function () {
//             cb3(function () {
//                 console.log("All done")
//             })
//         })
//     })
// }

// runInOrder(cb1, cb2, cb3);


// function userCreated(cb) {
//     console.log("userCreated");
//     setTimeout(() => {
//         cb();
//     }, 2000);
// }

// function loggedIn(cb) {
//     console.log("User Logged In");
//     setTimeout(() => {
//         cb();
//     }, 2000);
// }

// function userDataFetch(cb) {
//     console.log("user data fethed");
//     setTimeout(() => {
//         cb();
//     }, 2000)
// }

// userCreated(function () {
//     loggedIn(function () {
//         userDataFetch(function () {
//             console.log("user dashboard loaded");
//         })
//     });
// })


// function processData(input, callback){
//     callback(input);
// }

// processData('aman', function(str){
//     console.log(str.toUpperCase())
// })

// function retryOperation(callback, retries) {
//     if (callback()) {
//         console.log("operation sucessfull");
//     }
//     else {
//         console.log("operation failed");
//         if (retries > 0) {
//             console.log("retring operation... " + retries);
//             retryOperation(callback, retries - 1);
//         }
//         else {
//             console.log("No retries left, operation aborted");
//         }
//     }
// }

// function probabilityOfSuccess() {
//     return 0.5 < Math.random();
// }

// retryOperation(probabilityOfSuccess, 3);



// function loginUser(email, password, callback) {
//     setTimeout(() => {
//         if (email == "aman@gmail.com" && password == "12345") {
//             callback({ 'userId': 1234 }, null);
//         }
//         else {
//             callback({}, "Please provide a valid credentials");
//         }
//     }, 2000)
// }

// function getUserData(userId, callback) {
//     setTimeout(() => {
//         callback({ 'userId': userId, "name": "Aman", "role": "Admin" });
//     }, 1000)
// }

// function showDashboard(userData, callback) {
//     setTimeout(() => {
//         if (userData.role == "Admin") {
//             callback("Dashboard access granted");
//         }
//         else {
//             callback("you don't have permission to access Dashboard");
//         }
//     }, 2000);
// }

// loginUser("aman@gmail.com", "12345", function (obj, errMessage) {
//     if (errMessage) {
//         console.log(errMessage);
//         return;
//     }
//     console.log("userId fetched successfully...");
//     getUserData(obj.userId, function (userData) {
//         console.log("user data fetched successfully")
//         showDashboard(userData, function (message) {
//             console.log(message);
//         })
//     })
// })