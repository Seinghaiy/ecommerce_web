const router = require("express").Router();
const c = require("../controllers/orderController");

router.use(require("../middleware/authMiddleware"));
router.get("/", c.list);
router.post("/", c.create);

module.exports = router;
