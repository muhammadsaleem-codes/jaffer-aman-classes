// var std1={
//     name: 'muhammad saleem',
//     age: 23,
//     email: "abs@xyz.com",
//     courses:[ 'javaScript', "html", 'css'],
//     marks: [56, 67, 89, 90, 80, 79],


// }

// console.log(std1);
// console.log(std1.courses[1]);
// console.log(std1.courses.length);

// var sum = 0
// for(var i = 0; i < std1.marks.length; i++){
//     console.log(std1.marks[i]);
//      sum += std1.marks[i]
// }
// console.log(sum);



var std2 = {
    name: 'muhammad adnan',
    age: 19,
    marks: [56, 67, 89, 90, 80, 79],
    email: "abs@abc.com",
    scoreSum: function() {
//    console.log(this.marks);
      var getScore = this.marks;
      var sum = 0;
      for(var i = 0; i <this.marks.length; i++){
        // console.log(getScore[i]);
       sum += this.marks[i]
        
      }
      
        return sum
    }

}
var store= std2.scoreSum();
console.log("this is total of scoreSum =>",store);
