import React from 'react';

// Define the shape of the props
interface GreetingProps {
  name: string;
}

// Use React.FC (Functional Component) with our interface
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;