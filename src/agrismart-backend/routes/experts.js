const express = require('express');
const { body } = require('express-validator');
const {
    getAllExperts,
    getExpert,
    becomeExpert,
    updateExpertProfile,
    scheduleConsultation,
    getLearningResources
} = require('../controllers/expertController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllExperts);
router.get('/:id', getExpert);
router.get('/resources/learning', getLearningResources);

router.post('/become-expert', protect, [
    body('specialization').notEmpty().withMessage('Specialization is required'),
    body('qualifications').isArray({ min: 1 }).withMessage('At least one qualification is required'),
    body('experience').isNumeric().withMessage('Experience must be a number')
], becomeExpert);

router.put('/profile', protect, updateExpertProfile);
router.post('/consultation', protect, scheduleConsultation);

module.exports = router;