// console.log("one");
// console.log("two");
// console.log("three");

// console.log("One");
// console.log("two"); 
// console.log("three");
// function amod () {
//     console.log("Amod " + "Pramod ");
// }
// setTimeout(amod, 3000);

// console.log("four");

// function sum(a, b) {
//     console.log(a + b);
// }
// function calculator(a, b, sumCallback) {
//     sumCallback(a, b);
// }
// calculator(6, 2, sum);

//Nesting
// let age = 21;
// if(age >= 21) {
//     if(age >= 60) {
//         console.log("Senior");
//     } else {
//         console.log("Young");
//     }
// } 
//     else {
//         console.log("child");
    
// }

// for(let i=0; i<= 5; i++) {
//     let str = "";
//     for(let j=0; j<= 5; j++) {
//         str = str + j;
//     }
//     console.log(i, str);
// }

function getData(dataId, getNextData) {
    setTimeout (() => {
        console.log("data", dataId);
        if(getNextData) {
            getNextData();
        }
    }, 3000);
}
getData(1,() => {
    getData(2, () => {
        getData(3, () => {
            getData(4, () =>{
                getData(5, () =>{
                    getData(6, ()=> {
                        getData(7, () => {
                            getData(8, () =>{
                                getData(9, () =>{
                                    getData(10, ()=> {
                                        getData(11);
                                    })
                                })
                            })
                        })
                    })
                })
            })
        });
    })
})