const { Router } = require("express");

const messages = require("../data");

const indexRoute = Router();
indexRoute.get('/',(req,res) => res.render("index",{title: "Mini Messageboard", message: messages}));

indexRoute.get('/message/:id',(req,res)=>{
    const id = parseInt(req.params.id,10);
    const msg = messages.find(msg=> msg.id===id);
    if(!msg)
        return res.status(404).send("message not found");
    res.render("messageDetail", { title: "Message Detail", msg });
});
indexRoute.post('/message/:id/delete',(req,res)=>{
    const id = parseInt(req.params.id,10);
    const index = messages.findIndex(msg => msg.id===id);
    if(index!==-1) messages.splice(index,1);
    res.redirect('/');
});

indexRoute.get('/message/:id/edit',(req,res)=>{
    const id = parseInt(req.params.id,10);
    const message = messages.find(msg=> msg.id===id);
    if(!message) return res.status(404).send("message not found");
    res.render('editForm',{title: 'edit Message', message, error: null});

});
indexRoute.post('/message/:id/edit',(req,res)=>{
    const id = parseInt(req.params.id,10);
    const message = messages.find(msg=> msg.id===id);
    if(!message) return res.status(404).send("message not found");
     if (!req.body.user || !req.body.text) {
      return res.render('editForm', {
    title: 'Edit Message',
    message,     
    error: "Both fields are required!"
  });
    }
    message.user = req.body.user;
    message.text = req.body.text;
    message.added = new Date();
    res.redirect('/');
})
module.exports = indexRoute;