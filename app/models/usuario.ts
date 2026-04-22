
import {BaseModel,column, hasMany} from '@adonisjs/lucid/orm'
import Blog from '#models/blog'
import type{ HasMany } from '@adonisjs/lucid/types/relations'
export default class Usuario extends BaseModel{
    @column({isPrimary:true})
    declare id:number

    @column()
    declare nombre:string

    @column()
    declare correo:string

    @column()
    declare password:string

    @hasMany(()=>Blog,{
        foreignKey:'usuarioId',
    })
    declare blogs:HasMany<typeof Blog>
}