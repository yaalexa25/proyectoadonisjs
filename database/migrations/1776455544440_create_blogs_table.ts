import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'blogs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('usuario_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('usuarios')
      .onDelete('CASCADE')

      table.string('titulo').notNullable()
      table.text('contenido').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}