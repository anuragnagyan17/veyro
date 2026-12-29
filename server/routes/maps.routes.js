const express = require("express");
const router = express.Router();
const { authUser } = require("../middlewares/auth.middleware");
const mapController = require("../controllers/map.controller");
const { query } = require("express-validator");

router.get(
  "/get-coordinates",
  query("address").isLength().withMessage("Address is required"),
  authUser,
  mapController.getCoordinates,
);

module.exports = router;
