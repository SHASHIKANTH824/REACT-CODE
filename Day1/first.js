// creating a react library:

const react = {
    createElement: function(tag,styles,children){
        const element = document.createElement(tag);
        
        element.innertext = children;
        for(let key in styles){
            element.style[key] = styles[key];
        }

        return element;
    }
}



const reactdom = {
    render: function(element,root){
        root.append(element);
    }
}


const header1 =  react.createElement('h1',{fontsize:"30px",backgroundcolor:"blue",color:"white"},"Hello Coder");
const header2 =  react.createElement('h2',{fontsize:"20px",backgroundcolor:"black",color:"white"},"Kaise hoooo");


reactdom.render(header1,document.getElementById('root'));
reactdom.render(header2,document.getElementById('root'));
