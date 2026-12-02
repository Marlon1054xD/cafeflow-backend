const express = require("express");
const usuariosController = require("../controllers/usuarios.controller");
const { autenticar } = require("../middlewares/auth.middleware");
const { autorizarRoles } = require("../middlewares/role.middleware");
const multer = require("multer");

const avatarUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter(req, file, callback) {
    if (!["image/jpeg", "image/png"].includes(file.mimetype)) {
      const error = new Error("La foto debe ser JPG o PNG.");
      error.statusCode = 400;
      return callback(error);
    }
    return callback(null, true);
  },
});

const router = express.Router();

router.get("/me", autenticar, usuariosController.obtenerPerfil);
router.patch("/me", autenticar, usuariosController.actualizarPerfil);
router.put(
  "/me/avatar",
  autenticar,
  avatarUpload.single("avatar"),
  usuariosController.actualizarAvatar,
);
router.get(
  "/estadisticas",
  autenticar,
  autorizarRoles("admin"),
  usuariosController.obtenerEstadisticas,
);
router.get("/", autenticar, autorizarRoles("admin"), usuariosController.listar);
router.get(
  "/:id",
  autenticar,
  autorizarRoles("admin"),
  usuariosController.obtenerPorId,
);
router.patch(
  "/:id",
  autenticar,
  autorizarRoles("admin"),
  usuariosController.actualizarUsuario,
);

module.exports = router;
