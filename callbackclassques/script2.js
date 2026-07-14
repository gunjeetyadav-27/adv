
//Exercise--1
// function afterDelay(time,func){
//   setTimeout(function(){
//    func();
//   },time)

// }

// afterDelay(2,function(){
//   console.log("callback executed")
// })


// function getUser(username,func){

//   setTimeout(function(){
//   func('241',username);
//   },)

// }


//Exercise-->2
// function getUserPosts(userid,func){


//   let posts=['post1','post2','post3']

//   setTimeout(function(){

//     func(posts);
 
//   },)

// }

// getUser("gunjeet",function(id,username){

//   getUserPosts(id,function(posts){
//     console.log(posts);

//   })


// })

// Exercise-->3
function loginUser(func){

  let user={
    name:"gunjeet",
    class:"cse",
    id:"9",
  }

  setTimeout(function(){
    func(user);
  },1000)

}

function fetchPermissions(id,func){

  let permission=["instagram","facebook"]
  setTimeout(function(){
    func(permission);
  },1000)


}

function loadDashboard(permission,func){
  setTimeout(function(){
    func();
  },1000)
}

loginUser(function(user){

  fetchPermissions(user.id,function(permission){

  loadDashboard(permission,function(){
    console.log("Dashboard loaded")
  });

  });



})