// Appwrite client — falls back to mock mode when env vars are absent.
// Designed to be swappable: same export shape whether real or mock.
import { Client, Account, Databases } from 'appwrite'

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID
const dbId = import.meta.env.VITE_APPWRITE_DB_ID

export const isMockMode = !endpoint || !projectId

let client, account, databases
if (!isMockMode) {
  client = new Client().setEndpoint(endpoint).setProject(projectId)
  account = new Account(client)
  databases = new Databases(client)
}

export { client, account, databases, dbId }
