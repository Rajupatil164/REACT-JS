// JSX
const element = <h1>Hello, world!</h1>;
const element2 = <h1 className="greeting">Hello, world!</h1>;

//JSX include javascript inside {}
const name = "Raju";
const element3 = <h1 className="greeting">Hello, {name}!</h1>;

//components:
    //Functional Component
    function Welcome() {
        return <h1>Hello World</h1>;
    }


    //Class Component
    class Greeting extends React.Component {
        render() {
            return <h1 className="greeting">Hello, {this.props.name}!</h1>;
        }
    }

    //

// Props(Properties)
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function App() {
    return (
        <div>
            <Welcome />
            <Greeting name="Raju" />
        </div>
    );
}

//state:
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); // [stateVariable, functionToUpdate]

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}



class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "Raju"
    };
  }

  render() {
    return (
      <div>
        <Welcome />
        <Greeting name={this.state.name} />
      </div>
    );
  }
}

//Event Handling
function ClickExample() {
  function handleClick() {
    alert("Button clicked!");
  }

  return <button onClick={handleClick}>Click Me</button>;
}

//controlled components:
import React, { useState } from "react";

function SimpleForm() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent refresh
    alert(`Hello, ${name}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <button type="submit">Submit</button>
    </form>
  );
}





//Controlled Component Example
function ControlledInput() {
  const [value, setValue] = useState("");

  function handleChange(event) {
    setValue(event.target.value);
  }

  return (
    <div>
      <input type="text" value={value} onChange={handleChange} />
      <p>You typed: {value}</p>
    </div>
  );
}
