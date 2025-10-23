import { UserInputError } from '@vtex/api'
import { json } from 'co-body'

export async function validateBody(ctx: Context, next: () => Promise<any>) {
  const body = await json(ctx.req)
  const { id } = body as { id?: number }

  if (!id || id <= 0) {
    throw new UserInputError('O campo "id" deve ser um número positivo')
  }

  ctx.state.id = id
  await next()
}
