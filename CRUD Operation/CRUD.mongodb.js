/////////////////////// CRUD Operations /////////////////////////

use ("CrudDb")

//////Create////////

db.createCollection("Courses")

 db.Courses.insertOne({
     name:"Web Development free Course",
     price:0,
     assignments:12,
     projects:45
 })

 db.Courses.insertMany(
     [
     {
         name:"Python free Course",
         price:0,
         assignments:52,
         projects:12 
     },
     {
         name:"Web Development Paid Course",
         price:1200,
         assignments:14,
         projects:50 
     },
     {
         name:"Java free Course",
         price:0,
         assignments:12,
         projects:35 
     },
     {
         name:"CPP is Important Language",
         price:2000,
         assignments:52,
         projects:15 
     },
     {
         name:"Cloud Comuting Course",
         price:1000,
         assignments:56,
         projects:41
     },
 ]   
 )

//////Read////////

let a = db.Courses.find({price : 0})
console.log(a)
console.log(a.toArray())

let b = db.Courses.findOne({price : 0})
console.log(b)

//////Update////////

db.Courses.updateOne({price:0}, {$set:{price:1000}})

db.Courses.updateMany({price:0}, {$set:{price:1000}})

//////Delete////////

db.Courses.deleteOne({price:1000})

db.Courses.deleteMany({price:1000})



