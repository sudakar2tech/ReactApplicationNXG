import React from 'react'
function ReactForm() {
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [mobile, setMobile] = React.useState('');

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents page reload if inside a form
        setName(name);
        setEmail(email);
        setMobile(mobile);
    };

    return (


        <div>

            <form>

                <input type="text" placeholder="Enter your name" value={name}
                    onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder="Enter you email" value={email}
                    onChange={(e) => setEmail(e.target.value)} />
                <input type="text" placeholder="Enter you mobileno" value={mobile}
                    onChange={(e) => setMobile(e.target.value)} />

                <button onClick={handleSubmit}>Submit</button>
                <h1>{name}</h1>
                <h1>{email}</h1>
                <h1>{mobile}</h1>

            </form>

        </div>
    );
}

export default ReactForm;