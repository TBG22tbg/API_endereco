import { Module } from '@nestjs/common';
import { EnderecoController } from './endereco.controller';
import { EnderecoService } from './endereco.service';
//Importamos o HttpModule para permitir que nossa API faça requisições HTTP para outras APIs extrenas
import { HttpModule } from '@nestjs/axios'

@Module({
  imports: [HttpModule],
  controllers: [EnderecoController],
  providers: [EnderecoService]
})
export class EnderecoModule {}
