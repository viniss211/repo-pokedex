import { IOClients } from '@vtex/api'
import Status from './status'

// Clients da aplicação
export class Clients extends IOClients {
  public get status() {
    return this.getOrSet('status', Status)
  }
}
