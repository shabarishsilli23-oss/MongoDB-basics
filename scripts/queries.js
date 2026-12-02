// Adapted from shell commands for noninteractive mongosh.
const db = connect('mongodb://127.0.0.1:27017/collegeDB_practice_' + Date.now());
print('Database: ' + db.getName());
printjson(db.students.insertOne({
rollNo: 101,
name: "Ananya",
course: "MCA",
semester: 4
}));
printjson(db.students.insertMany([
{ rollNo: 102, name: "Rahul", course: "MCA", semester: 4 },
{ rollNo: 103, name: "Meera", course: "MCA", semester: 4 }
]));
printjson(db.students.find().toArray());
printjson(db.students.find({ course: "MCA" }).toArray());
printjson(db.students.updateOne(
{ rollNo: 101 },
{ $set: { semester: 5 } }
));
printjson(db.students.deleteOne({ rollNo: 103 }));
printjson(db.students.countDocuments());
printjson(db.getCollectionNames());
