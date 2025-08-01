import { useState } from 'react'

export default function App() {
	const [count, setCount] = useState(0)
	return (
		<div>
			<h1>Hello, World!</h1>
			<p>Count: {count}</p>
			<button onClick={() => setCount(count + 1)}>Increment</button>
			<p>This is a simple React application running in Electron.</p>
		</div>
	)
}
