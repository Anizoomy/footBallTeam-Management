const router = require("express").Router()

const { createPlayer, getAllPlayers, getPlayerByPosition, getPlayerByname, getPlayerByNumber } = require("../controller/playersController")

router.post("/player", createPlayer);
router.get("/player", getAllPlayers);
router.get("/player/position/:position", getPlayerByPosition); 
router.get("/player/name/:name", getPlayerByname); 
router.get("/player/number/:number", getPlayerByNumber)



module.exports = router