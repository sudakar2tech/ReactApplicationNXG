import React from 'react'

function Reactfruit()
{
    const fruits = ['apple', 'banana', 'dates', 'starwberry']
    return(
        <div>
             {fruits.map((z)=>(

              <ul>{z}</ul>

             ))}
        </div>

    );
}

export default Reactfruit;
