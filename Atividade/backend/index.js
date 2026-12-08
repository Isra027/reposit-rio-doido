import express from 'express';
import cors from 'cors';
import disciplinas from './disciplinas.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de disciplinas do curso de ADS' });
});

// crie aqui a rota GET /disciplinas.
// Ela deve devolver, em JSON, o array `disciplinas`
// (importado do arquivo disciplinas.js).

app.get('/disciplinas', (req, res) => {
  res.json(disciplinas);
});

app.listen(3000, () => {
  console.log('API rodando em http://localhost:3000');
});
