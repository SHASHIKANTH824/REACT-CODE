const element =  React.createElement('h1',{id:"first", className:"rahul", style:{backgroundColor:"blue",fontsize:"30px",color:"pink"}},"Hello Coder");
const element1 =  React.createElement('h2',{id:"second", className:"rahul", style:{backgroundColor:"black",fontsize:"30px",color:"pink"}},"bhayya");
const reactroot = ReactDOM.createRoot(document.getElementById('root'));

// reactroot.render(element); 
// reactroot.render(element1); 
// element will be rendered into the root. here whenever we render the new element , the data presented in that 
// div tag will be replaced by the newly rendered element, i.e whenever we render the new data into the reactroot then the previously 
// rendered data will be removed and new data will be rendered.

// so to solve this we will create an div element and we will put those two elements inside this div element. so that both elements will be 
// displayed in the screen .
const div1 = React.createElement('div',{},[element,element1]);
reactroot.render(div1); 

// "ReactDOM.render(element,document.getElementById('root'));"  here we are rendering(creating) the element in the DOM. the element is
// created in the DOM at the location of the id 'root' in the html file. but here we are not usig the this 
// "ReactDOM.render(element,document.getElementById('root'));" because it will not allow you to change the other option until the first 
// selected option is not loaded completely, Here the javascript is single threaded language, so that's why it will not load the data of 
// second operation before loading the data of the first operation.. for example, in netflix , when you click on movies button and 
// immediately clicks on another TV shows button, then here it Tv shows button will not work until the movies button is not loaded 
// completely . so that's why we don't use this method here. In new version react@18 , we use the method 
// "ReactDOM.createRoot(document.getElementById('root'))", here this will be handled by the reactDOM, by using this when we click on the
//  movies and then immediately click on another TV shows then reactDOM will handle it and will allow the TV shows button to be clicked 
// and stops the movies button to stop loading data and starts the TV shows button to load the data. 