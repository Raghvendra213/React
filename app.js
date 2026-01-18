const element = React.createElement("h1",{id:"first",className:"Rahul",style:{backgroundColor:"blue",fontSize:"30px",color:"red"}},"Hello Coder Army")
const element2 = React.createElement("h1",{id:"second",className:"Ram",style:{backgroundColor:"blue",fontSize:"30px",color:"red"}},"Hello Ram")


// ReactDOM.render(element,document.getElementById('root')); 

const div1 = React.createElement('div',{},[element,element2]);

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));

// Reactroot.render(element); 
// Reactroot.render(element2);

Reactroot.render(div1);