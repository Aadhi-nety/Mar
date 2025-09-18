"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const tourController_1 = require("../controllers/tourController");
const auth_1 = require("../middleware/auth");
// DEBUG: Check which functions are imported
console.log('=== DEBUG: Imported functions ===');
console.log('getTours:', typeof tourController_1.getTours, tourController_1.getTours);
console.log('getTour:', typeof tourController_1.getTour, tourController_1.getTour);
console.log('createTour:', typeof tourController_1.createTour, tourController_1.createTour);
console.log('updateTour:', typeof tourController_1.updateTour, tourController_1.updateTour);
console.log('deleteTour:', typeof tourController_1.deleteTour, tourController_1.deleteTour);
console.log('=================================');
const router = express_1.default.Router();
router.get('/', auth_1.authenticateToken, tourController_1.getTours);
router.get('/:id', tourController_1.getTour);
router.post('/', auth_1.authenticateToken, tourController_1.createTour);
router.put('/:id', auth_1.authenticateToken, tourController_1.updateTour);
router.delete('/:id', auth_1.authenticateToken, tourController_1.deleteTour);
exports.default = router;
