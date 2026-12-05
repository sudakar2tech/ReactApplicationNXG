import { useState, useRef } from "react"
import React  from 'react'

class Reactfetchfakapi extends React.Component
{

    constructor(props)
    {
        super(props);
        this.state = { items:[] , DataisLoaded:false};
    }

    componentDidMount(){

        fetch("https://fakestoreapi.com/products")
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
                        id:{item.id}, description : {item.description}
                       </ol>

                  ))
                  }

            </div>
        );
    }
}

export default Reactfetchfakapi;
