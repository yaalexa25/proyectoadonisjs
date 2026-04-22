import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'usuarios.listar': { paramsTuple?: []; params?: {} }
    'usuarios.guardar': { paramsTuple?: []; params?: {} }
    'blog.index': { paramsTuple?: []; params?: {} }
    'blog.strore': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'usuarios.listar': { paramsTuple?: []; params?: {} }
    'blog.index': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'usuarios.listar': { paramsTuple?: []; params?: {} }
    'blog.index': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'usuarios.guardar': { paramsTuple?: []; params?: {} }
    'blog.strore': { paramsTuple?: []; params?: {} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}