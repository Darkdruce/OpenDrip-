export interface Stream {
  id: string;
  sender: string;
  receiver: string;
  ratePerSecond: number;
  startTime: number;
  endTime: number;
}

const streams: Stream[] = [];

export function createStream(stream: Omit<Stream, "id">): Stream {
  const newStream = { ...stream, id: crypto.randomUUID() };
  streams.push(newStream);
  return newStream;
}

export function getStreams(): Stream[] {
  return streams;
}
