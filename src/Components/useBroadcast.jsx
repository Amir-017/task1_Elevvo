import { useEffect, useRef } from 'react';

export function useBroadcast(name, onMessage) {
  const channelRef = useRef(null);

  useEffect(() => {
    const channel = new <BroadcastChannel></BroadcastChannel>(name);
    channelRef.current = channel;
    channel.onmessage = (e) => onMessage(e.data);

    return () => channel.close(); 
  }, [name]);

  return (data) => channelRef.current?.postMessage(data);
}