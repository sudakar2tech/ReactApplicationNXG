import React from 'react'
class ReactProp extends React.Component
{
    render()
    {
        return(

            <div>
                <table>
                    <tr>
                        <th>Name:</th>
                        <th>Age:</th>
                        <th>Rank:</th>

                    </tr>
                    <tr>
                        <td>{this.props.name}</td>
                        <td>{this.props.age}</td>
                        <td>{this.props.Rank}</td>
                    </tr>
                </table>
            </div>
        )
    }
}
ReactProp.defaultProps={
    "name":"Sudakar",
    "age":30,
    "Rank":5
}

export default ReactProp;