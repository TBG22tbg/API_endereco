import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class EnderecoService {
  constructor(private readonly httpService: HttpService) {}

  async buscarEnderecoPorCep(cep: string) {
    // Removerá tudo que não for número // Exemplo: 01001-000 vira 01001000
    const cepLimpo = cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
      throw new BadRequestException(
        'O CEP informado deve conter 8 dígitos',
      );
    }

    try {
      const url = `https://viacep.com.br/ws/${cepLimpo}/json`;

      //Fazemos a requisição do tipo GET para a API informando o CEP que o usuário pasou, usando o HttpService
      const resposta = await lastValueFrom(
        this.httpService.get(url),
      );
      // O ViaCep retorna {erro: true} quando o cep não existe
      if (resposta.data.erro) {
        throw new NotFoundException('CEP não encontrado');
      }

      // Retornamos apenas os dados que queremos mostrar no front depois
      return {
        cep: resposta.data.cep,
        rua: resposta.data.logradouro,
        bairro: resposta.data.bairro,
        cidade: resposta.data.localidade,
        estado: resposta.data.uf,
      };
    } catch (erro) {
    // Se o erro já foi um erro tratado por nós, apenas develvemos ele novamente
      if (
        erro instanceof BadRequestException ||
        erro instanceof NotFoundException
      ) {
        throw erro;
      }
      // Qualquer outro erro, pode ser internet ou api fora do ar.
      throw new ServiceUnavailableException(
        'Não foi possível consultar o serviço de CEP no momento',
      );
    }
  }
}
