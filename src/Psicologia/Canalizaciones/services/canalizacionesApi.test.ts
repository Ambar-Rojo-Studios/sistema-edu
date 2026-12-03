import { expect, it, vi } from 'vitest'
import { listarCanalizacionesApi } from './canalizacionesApi'

vi.mock('../../../utils/services/catalogosApi', () => ({
  listarEstudiantesApi: vi.fn().mockResolvedValue([]),
}))

vi.mock('../../../utils/services/sigeanApi', () => ({
  referralsApi: {
    list: vi.fn().mockResolvedValue([{
      id: 1,
      studentId: 2,
      createdAt: '2026-01-01',
      referralDate: '2026-01-01',
      informationSource: 'TEACHER',
      manifestations: null,
      situationDescription: 'Descripción',
    }]),
  },
}))

it('muestra canalizaciones sin manifestaciones registradas', async () => {
  const registros = await listarCanalizacionesApi()
  expect(registros[0].descripcion).toBe('Descripción')
})
