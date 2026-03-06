// Expanded Web
// NYUSH F25 - gohai

let express = require('express');
// this loads the file system functions in node
// see https://nodejs.org/docs/latest/api/fs.html
let fs = require('node:fs');
let app = express();
let port = 3000;

app.use(express.static('public'));
// this line makes express interpret the JSON formatted
// data that the frontend (p5) is going to send
app.use(express.json());


let kb;

// this tries to load all stored knowledge from the file
// kb.json - if this fails, we start with an
// empty array
try {
  let data = fs.readFileSync('kb.json');
  kb = JSON.parse(data);
  console.log('Loaded knowledge base');
} catch (e) {
  kb = [];
}


app.get('/kb', function(req, res) {
  // this function is being called whenever the server
  // receives a HTTP GET request for /kb
  // - it returns all knowledge (in JSON format)
  res.json(kb);
});

app.post('/kb', function(req, res) {
  // this function is being called whenever the server
  // receives a HTTP POST request for /kb
  // - the data the client sent is in req.body
  console.log(req.body);
  let knowledge = req.body;
  // let's add some additional information
  knowledge.date = new Date().toISOString();
  knowledge.from = req.ip;
  // add it the messages array
  kb.push(knowledge);
  // and save the current knowledge base to a file (for permanence)
  fs.writeFileSync('kb.json', JSON.stringify(kb, null, 2));
  // its a good practice return the final message to the client
  res.json(kb);
});

app.listen(port, '0.0.0.0', function() {
  console.log('Example app listening on port ' + port);
});
