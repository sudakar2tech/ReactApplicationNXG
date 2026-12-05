import React from 'react';

class Reactupdate extends React.Component
{
    constructor(props)
    {
        super(props);
        this.state = {
           name:'Sudakar'
        };
    }
     handleChange= () => {
    this.setState({ name: 'Satish' });
  };


    render()
    {
        return (
            <div>
              
                <h1> Name: {this.state.name}</h1>
                <button onClick={this.handleChange}>Submit</button>
                
            </div>
        );
    }
}
export default Reactupdate;