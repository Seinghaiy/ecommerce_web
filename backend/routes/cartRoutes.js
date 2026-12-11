const router = require("express").Router();
const c = require("../controllers/cartController");

router.use(require("../middleware/authMiddleware"));
router.get("/", c.get);
router.post("/", c.add);
router.put("/:productId", c.update);
router.delete("/:productId", c.remove);

module.exports = router;
