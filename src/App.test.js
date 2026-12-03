import { render, screen } from '@testing-library/react';
import App from './App';

test('preserves colons in speaker names and caption text', async () => {
  const transcript = [
    'WEBVTT',
    '1\r\n00:00:01.000 --> 00:00:02.000\r\nMorgan: Which points: A or B?',
    '2\r\n00:00:02.000 --> 00:00:03.000\r\nRiley :3: Two choices: A and B.',
    '3\r\n00:00:03.000 --> 00:00:04.000\r\nOr B and C.',
    '4\r\n00:00:04.000 --> 00:00:05.000\r\nTeam:Geometry: See you at 3:05.',
    '5\r\n00:00:05.000 --> 00:00:06.000\r\nMorgan:Agreed.',
  ].join('\r\n\r\n');
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({ text: async () => transcript });

  try {
    render(<App />);
    expect(await screen.findAllByText('Riley :3')).toHaveLength(2);
    expect(screen.getByText('Two choices: A and B.')).toBeInTheDocument();
    expect(screen.getByText('Or B and C.')).toBeInTheDocument();
    expect(screen.getByText('Which points: A or B?')).toBeInTheDocument();
    expect(screen.getByText('Team:Geometry')).toBeInTheDocument();
    expect(screen.getByText('See you at 3:05.')).toBeInTheDocument();
    expect(screen.getByText('Agreed.')).toBeInTheDocument();
  } finally {
    global.fetch = originalFetch;
  }
});
