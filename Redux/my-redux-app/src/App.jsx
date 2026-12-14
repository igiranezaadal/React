import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount } from './features/counter/counterSlice';

export default function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className='container'>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(decrement())} className='b1'>-</button>
      <button onClick={() => dispatch(increment())} className='b2 b1'>+</button>
      <button onClick={() => dispatch(incrementByAmount(5))} className='b3 b1'>+5</button>
    </div>
  );
}
