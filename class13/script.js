


//    promis_try = new Promise((resolve,reject)=>{
//       let age = Math.floor(Math.random()*100);
//       console.log(age)
//       setTimeout(()=>{
//       if(age>=18){

//             resolve("you are eligible for voting");
            
//       }
//       else{
//             reject("you are not eligible for voting")
//       }
//       },2000)
// });
// const  a = promis_try 
// .then((done)=> console.log(done))
// .catch((ndone)=>console.log(ndone));

// console.log(a)




   promis_try = new Promise((resolve,reject)=>{
      let age = Math.floor(Math.random()*100);
      console.log(age)
      
      if(age>=18){

            resolve("you are eligible for voting");
            
      }
      else{
            reject("you are not eligible for voting")
      }
     
});
const  a = promis_try 
.then((done)=> console.log(done))
.catch((ndone)=>console.log(ndone));


console.log(a)

setTimeout(()=>{
      console.log(a)
},5000)








