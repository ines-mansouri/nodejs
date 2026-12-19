const request = require('supertest')
const app = require('../server')

describe('API Express', () => {
  test('GET / répond avec Hello World!', async () => {
    const response = await request(app).get('/')
    expect(response.status).toBe(200)
    expect(response.text).toBe('Hello World!')
  })

  test('GET / possède le type de contenu texte', async () => {
    const response = await request(app).get('/')
    expect(response.headers['content-type']).toMatch(/text\/html/)
  })

  test('GET /health répond avec le statut HTTP 200', async () => {
    const response = await request(app).get('/health')
    expect(response.status).toBe(200)
  })

  test('GET /health retourne un objet JSON', async () => {
    const response = await request(app).get('/health')
    expect(response.headers['content-type']).toMatch(/application\/json/)
  })

  test('GET /health retourne status ok', async () => {
    const response = await request(app).get('/health')
    expect(response.body).toEqual({ status: 'ok' })
  })

  test('GET /health ne retourne pas une erreur serveur', async () => {
    const response = await request(app).get('/health')
    expect(response.status).not.toBeGreaterThanOrEqual(500)
  })

  test('une route inconnue retourne 404', async () => {
    const response = await request(app).get('/route-inconnue')
    expect(response.status).toBe(404)
  })
})
