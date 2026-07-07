import { Controller, Get, Param } from '@nestjs/common';
import { EnderecoService } from './endereco.service';

@Controller('endereco')
export class EnderecoController {
    constructor(private readonly enderecoService:EnderecoService){}
    @Get(':cep')
    buscarEndereco(@Param('cep') cep:string){
        return this.enderecoService.buscarEnderecoPorCep(cep);
    }
}
