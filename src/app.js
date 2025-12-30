import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';
import routes from './routes';

// Classe principal da aplicação
class App {
  constructor() {
    // Cria uma instância do servidor Express
    this.server = express();

    //Conectando ao Mongo através da string/url
    mongoose
      .connect(
        'mongodb+srv://devhouse:devhouse@cluster0.02jbvkv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'
      )
      .then(() => console.log('✅ Conectado ao MongoDB com sucesso!'))
      .catch((err) => console.error('❌ Erro ao conectar ao MongoDB:', err));
    // Inicializa os middlewares e as rotas
    this.middlewares();
    this.routes();
  }

  // Aqui definimos os middlewares da aplicação
  middlewares() {
    this.server.use(cors());
    this.server.use(
      '/files',
      express.static(path.resolve(__dirname, '..', 'uploads'))
    );

    this.server.use(express.json());
  }

  // Aqui definimos as rotas da aplicação
  routes() {
    this.server.use(routes);
  }
}

// Exporta uma instância já pronta do servidor para ser usada em outro lugar
export default new App().server;
