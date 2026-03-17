const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());





let todo = [
    
]




app.get("/todo", (req, res) => {
    console.log("inside");

    res.json(todo);

})





app.post("/todo", (req, res) => {

    const newUser = {
        id: Date.now(),
        title: req.body.title,
        iscom:false
    }

    todo.push(newUser);
    console.log("user", todo);
    res.status(202).json(newUser)
})





// app.put("/todo/:id", (req, res) => {
//     todo = todo.map(user =>
//         user.id == req.params.id
//             ? { ...user, name: req.body.Editinput }
//             : user
//     );
//     res.json({ message: "user updated" })
// })




app.put("/todo/:id", (req, res) => {
    todo = todo.map(item =>
        item.id == req.params.id
            ? { ...item, title: req.body.title }
            : item
    );
    res.json({ message: "todo updated" });
});



app.delete("/todo/:id", (req, res) => {
    todo = todo.filter(user => user.id != req.params.id);
    res.json({ message: "user deleted" })
    console.log(id);
    
})





app.listen(PORT, () => {
    console.log(`sever running at http://localhost:${PORT}`);

})