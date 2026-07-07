import { Module } from '@nestjs/common';
import { EnderecoModule } from './endereco/endereco.module';

@Module({
  imports: [EnderecoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
