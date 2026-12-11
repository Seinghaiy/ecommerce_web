const router = require("express").Router();
const c = require("../controllers/userController");

router.use(require("../middleware/authMiddleware"));
router.get("/me", c.me);
router.put("/me", c.update);

module.exports = router;
