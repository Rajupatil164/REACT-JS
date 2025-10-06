import React, { useState } from "react";

// 1. Simple JSX
const element = <h1>Hello, world!</h1>;
const name = "Raju";
const element3 = <h1 className="greeting">Hello, {name}!</h1>;

// 2. Functional Component
function Welcome() {
  return <h1>Hello World</h1>;
}

// 3. Class Component
class GreetingClass extends React.Component {
  render() {
    return <h1 className="greeting">Hello, {this.props.name}!</h1>;
  }
}

// 4. Props Example
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// 5. State Example
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

// 6. Event Handling
function ClickExample() {
  function handleClick() {
    alert("Button clicked!");
  }
  return <button onClick={handleClick}>Click Me</button>;
}

// 7. Controlled Form
function SimpleForm() {
  const [name, setName] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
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

// 8. Controlled Input
function ControlledInput() {
  const [value, setValue] = useState("");
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p>You typed: {value}</p>
    </div>
  );
}

// MAIN APP
function App() {
  return (
    <div>
      {element}
      {element3}
      <Welcome />
      <Greeting name="Raju" />
      <GreetingClass name="Patil" />
      <Counter />
      <ClickExample />
      <SimpleForm />
      <ControlledInput />
    </div>
  );
}

export default App;
