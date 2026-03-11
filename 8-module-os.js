const os=require('os')

//info about the current user
const user=os.userInfo()
console.log(user);

console.log(`The System Uptime is ${os.uptime()} seconds`);

const ComProps={
    name:os.type(),
    relaese:os.release(),
    totalmem:os.totalmem(),
    freemem:os.freemem()
}
console.log(ComProps);
