var Students = ["Shaheer", "Ali", "Fareed", "Hashir" , "Zain"]
console.log(Students)

console.log("")

console.log("Student five is", Students[4])

var Students2 = ["Shaheer", "Ali", "Fareed", "Hashir" , "Zain"]
Students2.pop()
console.log(Students2)

console.log("")

var Students3 = ["Shaheer", "Ali", "Fareed", "Hashir" , "Zain"]
Students3.shift()
console.log(Students3)

var Students4 = ["Shaheer", "Ali", "Fareed", "Hashir" , "Zain"]
Students4.push("Mohsin")
console.log(Students4)

var Students5 = ["Shaheer", "Ali", "Fareed", "Hashir" , "Zain"]
Students5.unshift("Mohsin")
console.log(Students5)

console.log("")

var Students6 = ["Shaheer", "Ali", "Fareed", "Hashir" , "Zain"]
console.log("Total Students is", Students5.length)

console.log("")

var Students7 = ["Shaheer","Ali", "Fareed", "Hashir", "Zain","Shazaib"]
// var splitting = Students7.split(" ")
var final_array = []
for (var i = 0; i < Students7.length; i++) {
var capitalizing = Students7[i].toUpperCase()
    final_array.push(capitalizing)
}
console.log(final_array)






