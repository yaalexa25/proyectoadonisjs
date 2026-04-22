/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  usuarios: {
    listar: typeof routes['usuarios.listar']
    guardar: typeof routes['usuarios.guardar']
  }
  blog: {
    index: typeof routes['blog.index']
    strore: typeof routes['blog.strore']
  }
}
