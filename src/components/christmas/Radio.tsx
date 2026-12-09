import streamServerURL from '~/lib/StreamServerURL';
import RadioPlayer from '~/app/radio/RadioPlayer';
import { useEffect, useState } from 'react';

export default function ChristmasRadio() {
    const [title, setTitle] = useState('Connecting to radio... - Just a moment...');
    const [retries, setRetries] = useState(0);

    const startLogStream = () => {
        const eventSource = new EventSource('https://api.outsiderin.org/radio/title');

        // Handle incoming messages
        eventSource.onmessage = (event) => {
            const data = JSON.parse(event.data) as { title: string };
            if (data.title == null) { setTitle('The stream may be offline. - An error occurred'); return; }
            setTitle(data.title);
        };

        // Handle errors
        eventSource.onerror = (error) => {
            if (retries < 5) {
                setTimeout(startLogStream, 5000);
                setRetries(p => p++);
            }

            console.error('SSE error:', error);
            eventSource.close();
        };

        // Clean up on unmount
        return () => eventSource.close();
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(startLogStream, []);

    return <RadioPlayer source={streamServerURL + '/stream'} nowPlaying={title} />
}