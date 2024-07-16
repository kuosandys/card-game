import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5050;

const cardGameData = [
  {
    realName: 'Baymax',
    playerName: 'baymax123',
    asset: 'bay',
  },
  {
    realName: 'Capybara',
    playerName: 'capybara123',
    asset: 'capy',
  },
  {
    realName: 'Aardvark',
    playerName: 'aardvark123',
    asset: 'aard',
  },
];

app.get('/player.json', (req, res) => {
  res.json(cardGameData);
});

app.listen(PORT, () => {
  console.log(`Mock Card Game server running at http://localhost:${PORT}`);
});
