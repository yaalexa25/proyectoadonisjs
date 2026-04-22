import type { HttpContext } from '@adonisjs/core/http'
import Blog from '#models/blog'
export default class BlogController {
    //traer la informacion blogs
    async index({response}:HttpContext){
        const blogs=await Blog.query()
        return response.json(blogs)
    }
    async strore({request,response}:HttpContext){
            const data=request.only(['usuarioId','titulo','contenido'])
            const blogCreado=await Blog.create(data)
            return response.json({mensaje:"blog creado",
                blog:blogCreado})
    }
}