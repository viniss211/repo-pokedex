import type { ClientsConfig, ServiceContext, RecorderState } from '@vtex/api'
import { Service, method } from '@vtex/api'

import { Clients } from './clients'
import { validateBody } from './middlewares/validateBody'

const TIMEOUT_MS = 5000

const clients: ClientsConfig<Clients> = {
  implementation: Clients,
  options: {
    default: {
      retries: 2,
      timeout: TIMEOUT_MS,
    },
  },
}

declare global {
  type Context = ServiceContext<Clients, State>

  interface State extends RecorderState {
    id: number
  }
}

export default new Service({
  clients,
  routes: {
    'find-pokemon': method({
      POST: [
        validateBody,
        async (ctx: Context) => {
          const { id } = ctx.state
          try {
            const pokemon = await ctx.clients.status.findPokemon(id)
            const height = Number(pokemon?.height)
            if (Number.isNaN(height)) {
              ctx.status = 500
              ctx.body = { message: 'Resposta inválida da PokeAPI' }
              return
            }
            if (height >= 15) {
              ctx.status = 400
              ctx.body = {
                message: `Pokémon muito alto (altura = ${height}). A altura deve ser menor que 15`,
              }
              return
            }
            const { name, sprites } = pokemon
            ctx.status = 200
            ctx.body = {
              id,
              name,
              height,
              image: sprites?.front_default ?? null,
            }
          } catch (error) {
            ctx.status = 500
            ctx.body = { message: 'Erro ao consultar Pokémon' }
          }
        },
      ],
    }),
  },
})
