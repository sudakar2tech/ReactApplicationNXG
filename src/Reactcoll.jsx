import React from 'react'

function Reactcoll()
{
    const collage =[
{id:1, name:"NGT univ"},
{id:12, name:"NGT coll"},
{id:3, name:"NGT college of Arts"}

    ];

    return (
        <div>
        <ul>
        {collage.map((z)=> <Ngt key={z.id} name={z.name}/>)}
        </ul>
        </div>
    )};

    function Ngt(props)
    {
        return(
            <div>
                <h1>{props.name}</h1>
            </div>
        )
    }

    export default Reactcoll;