import { Component } from 'react';

// Define the shape of the internal state
interface CounterState {
  count: number;
}

// React.Component<Props, State>
class Counter extends Component<{}, CounterState> {
  // Initialize state with the correct type
  state: CounterState = {
    count: 0,
  };

  // 'void' means this function doesn't return anything
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={{ marginTop: '20px' }}>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;