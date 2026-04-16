// console.log("hello from node js")
const express = require("express"); 

const app=express();


app.get("/test", (req, res) => {
  console.log("test api called....");
  res.send("Test Api Called...");
});

app.get("/user", (req, res) => {
  //res.json(user)
  res.json({
    message: "user fetched successfully!!",
    data: user,
  });
});

//var c=100
//console.log("x=",c)
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`server started on PORT ${PORT}`);
});
