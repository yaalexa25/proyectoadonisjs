 import type { HttpContext } from '@adonisjs/core/http'
import Usuario from '#models/usuario'
export default class UsuariosController {
    //traer la informacion usuarios
    async listar({response}:HttpContext){
        const usuarios=await Usuario.query()
        return response.json(usuarios)
    }
   async guardar({request,response}:HttpContext){
        const data=request.only(['nombre','correo','password'])
        const usuarioCreado=await Usuario.create(data)
        return response.json({mensaje:"usuario creado",
            usuario:usuarioCreado})
    }
}