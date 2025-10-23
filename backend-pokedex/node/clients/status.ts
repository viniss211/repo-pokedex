import type { InstanceOptions, IOContext } from '@vtex/api'
import { ExternalClient } from '@vtex/api'

export default class Status extends ExternalClient {
  constructor(context: IOContext, options?: InstanceOptions) {
    super('https://pokeapi.co/api/v2', context, {
      ...options,
      timeout: 5000, // aumenta o tempo limite para evitar reset
    })
  }

  public async findPokemon(id: number): Promise<any> {
    return this.http.get(`/pokemon/${id}`, {
      metric: 'find-pokemon',
    })
  }

  public async healthCheck(): Promise<any> {
    return this.http.get(`/pokemon/1`, {
      metric: 'health-check',
    })
  }
}
