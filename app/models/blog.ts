import {BaseModel,belongsTo,column} from '@adonisjs/lucid/orm'
import Usuario from './usuario.ts'
import type{ BelongsTo } from '@adonisjs/lucid/types/relations'
export default class Blog extends BaseModel{
    @column({isPrimary:true})
    declare id:number

    @column({columnName:'usuario_id'})
    declare usuarioId:number

    @column()
    declare titulo:string

    @column()
    declare contenido:string

    @belongsTo(()=>Usuario,{
        foreignKey:'usuarioId'
    })
    declare usuario:BelongsTo<typeof Usuario>
}