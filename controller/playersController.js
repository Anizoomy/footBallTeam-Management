const playerModel = require("../models/playersModel")

exports.createPlayer = async (req, res) => {
  try {
    const { teamName, playerName, playerNumber, playerPosition, playerCountry, playerAge, starting } = req.body;
    if (!teamName || 
      !playerName || 
      !playerNumber || 
      !playerPosition || 
      !playerCountry || 
      !playerAge  ) {
      return res.status(400).json({
        message: "Please insert field"
      })
    }
    const data = await playerModel.create({
      teamName,
      playerName,
      playerNumber,
      playerPosition,
      playerCountry,
      playerAge,
      starting
    })
    res.status(201).json({
      message: "Players created successfully",
      data
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};

exports.getAllPlayers = async (req, res) => {
  try {
    const data = await playerModel.find()
    res.status(200).json({
      message: "Players retrieved successfully",
      data
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};

exports.getPlayerByPosition = async (req, res) => {
  try {
    const playerPosition = req.params.position
    console.log("position param:", playerPosition)
    const player = await playerModel.find({ playerPosition: playerPosition })
    console.log("Players found", player)  
      
    if(!player) {
      return res.status(404).json({
        message: "Player not found"
      })
    }
    res.status(200).json({
      message: `Players with the position: ${playerPosition} successfully fetch`,
      data: player
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};

exports.getPlayerByname = async (req, res) => {
  try {
    const playerName = req.params.name
    
    const player = await playerModel.find({
       playerName: playerName
       })

    if (!player) {
      return res.status(404).json({
        message: "Player not found"
      })
    }
    res.status(200).json({
      message: `Player with name: ${playerName} successfully fetch` ,
      data: player
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
};

exports.getPlayerByNumber = async (req, res) => {
  try {
    const playerNumber = req.params.number

    const player = await playerModel.find({
       playerNumber: playerNumber 
      });

    if (!player) {
      return res.status(404).json({
         message: 'Player not found'
         });
    } 
    res.status(200).json({
      message: `Player with number:${playerNumber} successfully fetched`,
      data: player
    });
  } catch (error) {
    res.status(500).json({ 
      message: error.message 
    });
  }
};