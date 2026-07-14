function abcd(func1){
  func1(function(func3){
    func3(function(func5){
      func5(function(){
        console.log("heelo")
      });
    });
  }); 
}


abcd(function(func2){
  func2(function(func4){
    func4( function(func5){
      func5();
     
       });
    });
});