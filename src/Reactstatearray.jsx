import React from 'react';
class Reactstatearray extends React.Component{
    constructor()
    {
        super();
        this.state=[{"name":"hari"},{"age":"40"}]
    }
    render(){
        return(
            <div>
                <h2>React JS traning array</h2>
                <h2>Name: {this.state[0].name}</h2>
                <h2>age: {this.state[1].age}</h2>
            </div>
        )
    }
}

export default Reactstatearray;