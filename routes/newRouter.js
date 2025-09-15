const { Router } = require("express");
const newForm = Router();
const messages = require("../data");

newForm.get('/',(req,res) => res.render("form",{title: "Add a new message", message: messages, error: null}));

newForm.post('/',(req,res) => {
    console.log("form body", req.body);
    
   const {authorText,authorName} = req.body;

    if (!req.body.authorName || !req.body.authorText) {
  return res.render('form',{title: "Add a new message", error: "both fields are required"});
}

    messages.push({
      id: Date.now(),
       user: authorName,
        text: authorText,
        added: new Date()
    });
    res.redirect('/');
});
module.exports = newForm;