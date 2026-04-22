import router from "@adonisjs/core/services/router";
import UsuariosController from "#controllers/usuarios_controller";
import BlogController from "#controllers/blog_controller";

//index strore
//rutas usuario
router.get('/usuarios',[UsuariosController,'listar']);
router.post('/usuarios',[UsuariosController,'guardar']);

//rutas blog
router.get('/blog',[BlogController,'index']);
router.post('/blog',[BlogController,'strore']);