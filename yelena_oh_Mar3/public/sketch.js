// Expanded Web
// NYUSH F25 - gohai

let kb = [];
let knowledgeInputEl;
let questionInputEl;

function setup() {
  createCanvas(400, 400);

  // this sends a HTTP GET request to /kb
  // and calls the gotKnowledgeBase function with the
  // data received
  httpGet('/kb', 'json', gotKnowledgeBase);

  knowledgeInputEl = createInput();
  knowledgeInputEl.attribute('placeholder', 'Add something you know or believe');
  let buttonEl = createButton('Submit Knowledge');
  buttonEl.mouseClicked(postKnowledge);

  questionInputEl = createInput();
  buttonEl = createButton('Add something you know');
  buttonEl.mouseClicked(askQuestion);
}

function draw() {
  background(255);
  /*
  let offY = 30;
  for (let i=messages.length-1; i >= 0; i--) {
    text(messages[i].from + ' wrote: ' + messages[i].text, 20, offY);
    offY += 20;
  }
  */
}

// a so-called "callback" function
// (invoked whenever the response from the server is available)
function gotKnowledgeBase(data) {
  kb = data;
  console.log('Knowledge Base', kb)
}

function postKnowledge() {
  // you could put any additional data into this object
  // to be sent to the backend and stored there
  let knowledge = {
    text: knowledgeInputEl.value(),
  };

  // this sends a HTTP POST request to /kb
  httpPost('/kb', 'json', knowledge);
  knowledgeInputEl.value('');
}

function askQuestion() {
  let prompt = 'Answer the following question, considering these ';
  prompt += 'truths and shared believes held by the community that ';
  prompt += 'operates this device.\n\n';
  for (let i=0; i < kb.length; i++) {
    prompt += (i+1) + '.: ' + kb[i].text + '\n';
  }
  prompt += '\n';
  prompt += 'Question: ' + questionInputEl.value();
  console.log(prompt);
}