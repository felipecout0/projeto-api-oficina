import express from "express";
const router = express.Router();
router.get("/teste-oficina", (req, res) => {
    res.status(200).json({ messagem: "Conexão com API realizada com sucesso..." });
});
export default router;
//# sourceMappingURL=TestConectionController.js.map