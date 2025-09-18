"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const tourController_1 = require("../controllers/tourController");
const auth_1 = require("../middleware/auth");
// DEBUG: Check middleware function
console.log('=== DEBUG: Middleware ===');
console.log('authenticateToken:', typeof auth_1.authenticateToken, auth_1.authenticateToken);
console.log('=========================');
const router = express_1.default.Router();
router.get('/', auth_1.authenticateToken, tourController_1.getTours);
router.get('/:id', tourController_1.getTour);
router.post('/', auth_1.authenticateToken, tourController_1.createTour);
router.put('/:id', auth_1.authenticateToken, tourController_1.updateTour);
router.delete('/:id', auth_1.authenticateToken, tourController_1.deleteTour);
exports.default = router;
