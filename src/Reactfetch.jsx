import { useState, useRef } from "react"
import React  from 'react'

class Reactfetch extends React.Component
{

    constructor(props)
    {
        super(props);
        this.state = { items:[] , DataisLoaded:false};
    }

    componentDidMount(){

        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((json) => {
            this.setState({
                  items: json,
                  DataisLoaded:true

            });

        });

        
    }

    render(){
      const {DataisLoaded, items}= this.state;
      if(!DataisLoaded) 
        return(
      <div>Please wait.......</div>
    );
        return(
            <div>
                 { items.map((item) => (

                       <ol key= {item.id}>
                        id:{item.id}, UserEmail : {item.email}
                       </ol>

                  ))
                  }

            </div>
        );
    }
}

export default Reactfetch;
