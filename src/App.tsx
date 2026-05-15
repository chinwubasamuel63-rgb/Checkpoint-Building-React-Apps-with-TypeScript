import Greeting from './components/Greeting';
import Counter from './components/Counter';

function App() {
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>TypeScript Checkpoint</h1>
      
      {/* Passing the required 'name' prop to Greeting */}
      <Greeting name="Software Developer" />
      
      {/* Rendering the Counter component */}
      <Counter />
    </div>
  );
}

export default App;