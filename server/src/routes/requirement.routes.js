import { Router } from 'express';
import { resolveRequirements, listRequirements } from '../controllers/requirement.controller.js';

const router = Router();

router.get('/', resolveRequirements);
router.get('/all', listRequirements);

export default router;

