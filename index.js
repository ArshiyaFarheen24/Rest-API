const express = require("express");
const app = express();
app.set("view engine", "ejs");
const path = require("path");
const { v4: uuidv4 } = require('uuid');
//uuidv4(); // ⇨ '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed'
const port = 8000;
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
let posts = [
  {
    id:"a",
    username: "Arshiya",
    content: "MAy allah blessme with success",
  },
  {
    id:uuidv4(),
    username: "apnacollege",
    content: "indias loved coding community",
  },
  {
    id:uuidv4(),
    username: "dsa",
    content: "entry to maang ",
  },
];
app.get("/posts", (req, res) => {
  //res.send("server is workinf well arshi",);
  res.render("index.ejs", { posts });
});
app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});
app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id =uuidv4();
  posts.push({ username, content , id });
  //console.log(req.body);
  // res.send("serving working");
  res.redirect("/posts");
});
app.get("/posts/:id",(req,res)=>
{ 
    let { id } =req.params;
    let post=posts.find((p)=>id===p.id);
    res.render("show.ejs",{ post });
   // res.send("working");

}
);
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newcontent = req.body.content;
  let post = posts.find((p) => id === p.id);

//   if (!post) {
//     return res.status(404).send("Post not found");
//   }

  post.content = newcontent;
 // console.log(ne);
 console.log(post);
  res.send("Patch request working");
});

app.listen(port, () => {
  console.log(`sever is listenint at ${port}`);
});
