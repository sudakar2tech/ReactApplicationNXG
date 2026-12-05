import React  from "react";

class Reactstate extends React.Component{
    constructor()
    {
        super();
        this.state = {
            "name":"ajay",
            "age":40
        }
    }
        render(){
            return(
                <div>
                    <h1>React JS training</h1>
                    <h2>Name: {this.state.name}</h2>
                    <h2>Age: {this.state.age}</h2>
                </div>
            )
        }
    
}

export default Reactstate;