
console.log('start');
setTimeout(()=>{
    console.log('set timeout 1');
},1000)

Promise.resolve(()=>{
    console.log('in promise 1');
})

Promise.resolve(()=>{
    console.log('in promise 2');
    setTimeout(()=>{
        console.log('set timeout 2');
   },0)
})

setTimeout(()=>{
    Promise.resolve(()=>{
        console.log('in promise 3');
    })
},3000)

setTimeout(()=>{
    console.log("in set timeout 4");
},4000)