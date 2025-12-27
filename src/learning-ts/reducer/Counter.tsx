import { useReducer } from "react"

interface Action {
    type: string;
    payload: number;
}

function reducer(state: number, action: Action) {
    switch (action.type) {
        case 'increment':
            return state + action.payload;
        case 'decrement':
            return state - action.payload;
        default:
            return state;
    }
}

export const Counter = () => {
    const [count, dispatch] = useReducer(reducer, 0);
    
    return(
        <>
            <div>Counter Component</div>
            <button onClick={() => dispatch({ type: 'increment', payload: 1 })}>Increment</button>
            <button onClick={() => dispatch({ type: 'decrement', payload: 1 })}>Decrement</button>
            <div>Count: {count}</div>
        </>
    )
}