// Each option scores one thing: a scent family, a strength or a note. "image" is the photo shown beside it.
export const questions = [
  { text: 'Where would you rather be?', options: [
    { label: 'A flower market', family: 'Floral', image: 'paper-rose' },
    { label: 'A forest trail', family: 'Woody', image: 'vetiver-rain' },
    { label: 'The seaside', family: 'Fresh', image: 'salt-air' },
    { label: 'A candlelit room', family: 'Amber', image: 'amber-hour' },
  ] },
  { text: 'What are you drinking?', options: [
    { label: 'Water with lemon', family: 'Fresh', image: 'salt-air' },
    { label: 'Black tea', family: 'Woody', image: 'cedar-study' },
    { label: 'Rose lemonade', family: 'Floral', image: 'paper-rose' },
    { label: 'Spiced chocolate', family: 'Amber', image: 'amber-hour' },
  ] },
  { text: 'How noticeable should it be?', options: [
    { label: 'Close to the skin', intensity: 'light', image: 'soft-vanilla' },
    { label: 'Fills the room', intensity: 'strong', image: 'night-jasmine' },
  ] },
  { text: 'Which would you reach for?', options: [
    { label: 'Vanilla', note: 'Vanilla', image: 'soft-vanilla' },
    { label: 'Cedar', note: 'Cedar', image: 'cedar-study' },
    { label: 'Bergamot', note: 'Bergamot', image: 'morning-fig' },
    { label: 'Rose', note: 'Rose', image: 'paper-rose' },
  ] },
]
