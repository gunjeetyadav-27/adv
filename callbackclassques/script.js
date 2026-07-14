// function afterDelay(time,cb){
//   setTimeout(()=>{
//     cb();
//   },time)

// }

// afterDelay(0,function print(){
//   console.log("callback executed")
// })



// function getuser(username,cb)
// {
// setTimeout(() => {
//   cb({id:1,username:username});

  
// }, 0);
// }

// function getuserposts(id,cb){
//   setTimeout(()=>{
//    cb(["post1","post2"])
//   },0)

// }
// getuser("gunjeet",function(dets){
//   getuserposts(dets.id,function(det){
//     console.log(det);
//     console.log(dets.username);

//   })

// })


// function loginUser(name,cb){
//   setTimeout(()=>{
//    cb({
//     name:"gunjeet",
//     age:21,
//     id:266,

//    })
//   },0)

// }


// function fetchPermission(i,cb){
//   setTimeout(() => {
//     cb(["permission1","permission2"])
    
//   }, 0);

// }

// function DashboardLoaded(permission,cb1){
//   setTimeout(()=>{
//     cb1();
//   },0)

// }

// loginUser("gunjeet",function(dets){
//   fetchPermission(dets.id,function(det){
//     DashboardLoaded(det,function(){
//       console.log("dashboard loaded")
//     })
    
//   })
// })