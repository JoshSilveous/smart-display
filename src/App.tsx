import { useEffect, useState } from 'react'

export default function App() {
	const [count, setCount] = useState(0)
	// Day 1
	const [imageUrl1, setImageUrl1] = useState(null)
	const [status1, setStatus1] = useState('Loading latest outlook...')
	// Day 2
	const [imageUrl2, setImageUrl2] = useState(null)
	const [status2, setStatus2] = useState('Loading latest outlook...')
	// Day 3
	const [imageUrl3, setImageUrl3] = useState(null)
	const [status3, setStatus3] = useState('Loading latest outlook...')

	useEffect(() => {
		// Day 1
		const times1 = ['2000', '1630', '1300', '0600']
		// Day 2
		const times2 = ['2000', '1730', '1300', '0600']
		// Day 3
		const times3 = ['0830']
		const baseUrl = 'https://www.spc.noaa.gov/products/outlook/'

		const loadLatestImage = (
			setImageUrl: React.Dispatch<React.SetStateAction<string | null>>,
			setStatus: React.Dispatch<React.SetStateAction<string>>,
			times: string[],
			prefix: string
		) => {
			setStatus('Loading latest outlook...')
			setImageUrl(`${baseUrl}${prefix}_${times[0]}.gif`)
		}

		// Initial load
		loadLatestImage(setImageUrl1, setStatus1, times1, 'day1otlk')
		loadLatestImage(setImageUrl2, setStatus2, times2, 'day2otlk')
		loadLatestImage(setImageUrl3, setStatus3, times3, 'day3otlk')

		// Set up intervals
		const interval1 = setInterval(
			() => loadLatestImage(setImageUrl1, setStatus1, times1, 'day1otlk'),
			10 * 60 * 1000
		)
		const interval2 = setInterval(
			() => loadLatestImage(setImageUrl2, setStatus2, times2, 'day2otlk'),
			10 * 60 * 1000
		)
		const interval3 = setInterval(
			() => loadLatestImage(setImageUrl3, setStatus3, times3, 'day3otlk'),
			10 * 60 * 1000
		)

		return () => {
			clearInterval(interval1)
			clearInterval(interval2)
			clearInterval(interval3)
		}
	}, [])

	const times1 = ['2000', '1630', '1300', '0600']
	const times2 = ['2000', '1730', '1300', '0600']
	const times3 = ['0830']
	const baseUrl = 'https://www.spc.noaa.gov/products/outlook/'

	const handleImageError = (
		setImageUrl: React.Dispatch<React.SetStateAction<string | null>>,
		setStatus: React.Dispatch<React.SetStateAction<string>>,
		times: string[],
		prefix: string,
		imageUrl: string | null
	) => {
		const currentIdx = imageUrl
			? times.findIndex((time: string) => imageUrl.endsWith(`${prefix}_${time}.gif`))
			: -1
		const nextIdx = currentIdx + 1
		if (nextIdx < times.length) {
			setImageUrl(`${baseUrl}${prefix}_${times[nextIdx]}.gif`)
			setStatus(`Trying outlook time: ${times[nextIdx]}Z`)
		} else {
			setStatus('Could not load outlook image.')
			setImageUrl(null)
		}
	}

	const handleImageLoad = (setStatus: React.Dispatch<React.SetStateAction<string>>) => {
		setStatus('')
	}

	return (
		<div style={{ padding: '2rem', fontFamily: 'sans-serif', textAlign: 'center' }}>
			<h1>Hello, World!</h1>
			<p>Count: {count}</p>
			<button onClick={() => setCount(count + 1)}>Increment</button>
			<p>This is a simple React application running in Electron.</p>

			<h2>SPC Day 1 Convective Outlook</h2>
			<p>{status1}</p>
			{imageUrl1 && (
				<img
					src={imageUrl1}
					alt='SPC Day 1 Outlook'
					style={{ maxWidth: '800px', width: '100%', border: '1px solid #ccc' }}
					onError={() =>
						handleImageError(
							setImageUrl1,
							setStatus1,
							times1,
							'day1otlk',
							imageUrl1
						)
					}
					onLoad={() => handleImageLoad(setStatus1)}
				/>
			)}

			<h2>SPC Day 2 Convective Outlook</h2>
			<p>{status2}</p>
			{imageUrl2 && (
				<img
					src={imageUrl2}
					alt='SPC Day 2 Outlook'
					style={{ maxWidth: '800px', width: '100%', border: '1px solid #ccc' }}
					onError={() =>
						handleImageError(
							setImageUrl2,
							setStatus2,
							times2,
							'day2otlk',
							imageUrl2
						)
					}
					onLoad={() => handleImageLoad(setStatus2)}
				/>
			)}

			<h2>SPC Day 3 Convective Outlook</h2>
			<p>{status3}</p>
			{imageUrl3 && (
				<img
					src={imageUrl3}
					alt='SPC Day 3 Outlook'
					style={{ maxWidth: '800px', width: '100%', border: '1px solid #ccc' }}
					onError={() =>
						handleImageError(
							setImageUrl3,
							setStatus3,
							times3,
							'day3otlk',
							imageUrl3
						)
					}
					onLoad={() => handleImageLoad(setStatus3)}
				/>
			)}
		</div>
	)
}
