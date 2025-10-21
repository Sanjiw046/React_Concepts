// console.log({} == {});

// console.log([1,2,4] == [1,2,3])

// console.log([1,2,3] === [1,2,3]);

// console.log([1,2,4] == '1,2,3');

// console.log([1,2,3]=='123');

console.log('start');
setTimeout(()=>{
    console.log('set timeout 1');
},1000)

new Promise(()=>{
    console.log('in promise 1');
})

new Promise(()=>{
    console.log('in promise 2');
    setTimeout(()=>{
        console.log('set timeout 2');
   },0)
})

setTimeout(()=>{
    console.log('set timeout 4');
    new Promise(()=>{
        console.log('in promise 3');
    })
},3000)

setTimeout(()=>{
    console.log("in set timeout 5");
},4000)