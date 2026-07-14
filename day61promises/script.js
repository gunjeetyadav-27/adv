let pr=new Promise(function(res,rej){
  setTimeout(()=>{
    let rn=Math.floor(Math.random()*10);
    if(rn>5){
      res(rn);
    }
    else{
      rej(rn);
    }
  },0);
});

// pr
// .then(function(){
  
// console.log("resolved")
// }
// )
// .catch(function(){
//   console.log("error recieved")
// })

async function abcd(){
  try{
    let val=await pr;
    console.log(val);
  }

  catch(err){
    console.error(err);
  }
}


abcd();