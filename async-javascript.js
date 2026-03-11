console.log('first task');

// We "schedule" this task for later
setTimeout(() => {
    console.time('Loop Time');
    for (let i = 0; i <=10000000; i++) {
       if(i==10000000){
        console.log("Everyone is waiting");
        
       }
    }
    console.timeEnd('Loop Time');
}, 0); 

// This will now run IMMEDIATELY after 'first task'
console.log('next task');