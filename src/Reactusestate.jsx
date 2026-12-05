import React , { useState } from 'react'

function Reactusestate() {

    const [name , setName] = React.useState('');
    const [mark, setMark] =  React.useState('');


    const handleChange = (e) => {

        e.preventDefault()
        alert(`Hello, ${name}! your mark is ${mark}.`);
    }


    return (

        <div>
            <form>
                <input type="text" placeholder="Enter your name" value={name}
                onChange={(e)=> setName(e.target.value)}/>

                 <input type="text" placeholder="Enter your mark" value={mark}
                onChange={(e)=> setMark(e.target.value)}/>
               <br></br>
               
               <button type ="button" onClick={handleChange}>Submit</button>
            </form>
        </div>
    );
}

export default Reactusestate;
